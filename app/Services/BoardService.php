<?php

namespace App\Services;

use App\Repositories\Eloquent\BoardRepository;
use App\Models\Board;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Pagination\LengthAwarePaginator;

class BoardService
{
    protected $repository;
    protected $cacheVersionKey = 'board_cache_v1';

    public function __construct(BoardRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Get the current cache version to ensure driver-agnostic atomic invalidation.
     */
    protected function getCacheVersion(): int
    {
        // For file drivers, we handle the non-atomic increment via get/put
        return (int) Cache::get($this->cacheVersionKey, 1);
    }

    /**
     * Increment the cache version to invalidate all current caches globally.
     */
    protected function incrementCacheVersion(): void
    {
        Cache::forever($this->cacheVersionKey, $this->getCacheVersion() + 1);
    }

    /**
     * Get paginated board members with versioned caching.
     */
    public function getBoards(array $params): LengthAwarePaginator
    {
        $v = $this->getCacheVersion();
        $cacheKey = "board_list_v{$v}_p" . ($params['page'] ?? 1) . "_s" . ($params['per_page'] ?? 10) . "_q" . ($params['search'] ?? '') . "_st" . ($params['status'] ?? '');

        return Cache::remember($cacheKey, 120, function () use ($params) {
            return $this->repository->paginate(
                $params['per_page'] ?? 10,
                $params['search'] ?? null,
                $params['status'] ?? null
            );
        });
    }

    /**
     * Get a single member by ID with caching.
     */
    public function getMember(int $id): ?Board
    {
        $v = $this->getCacheVersion();
        return Cache::remember("board_detail_v{$v}_{$id}", 300, function () use ($id) {
            return $this->repository->find($id);
        });
    }

    /**
     * Create a member with image handling and cache invalidation.
     */
    public function createMember(array $data): Board
    {
        return \DB::transaction(function () use ($data) {
            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                $data['image'] = $data['image']->store('board', 'public');
            }

            $board = $this->repository->create($data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $board;
        });
    }

    /**
     * Update member with image handling and cache invalidation.
     */
    public function updateMember(int $id, array $data): Board
    {
        return \DB::transaction(function () use ($id, $data) {
            $board = $this->repository->find($id);
            if (!$board) throw new \Exception("Member not found");

            $oldImage = $board->image;

            if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
                $data['image'] = $data['image']->store('board', 'public');
                
                \DB::afterCommit(function () use ($oldImage) {
                    if ($oldImage && !filter_var($oldImage, FILTER_VALIDATE_URL)) {
                        \Storage::disk('public')->delete($oldImage);
                    }
                });
            } else {
                unset($data['image']);
            }

            $this->repository->update($board, $data);
            
            \DB::afterCommit(function () {
                $this->incrementCacheVersion();
            });
            
            return $board;
        });
    }

    /**
     * Delete member and its associated image.
     */
    public function deleteMember(int $id): bool
    {
        return \DB::transaction(function () use ($id) {
            $board = $this->repository->find($id);
            if (!$board) return false;

            $imagePath = $board->image;
            $deleted = $this->repository->delete($board);
            
            \DB::afterCommit(function () use ($imagePath) {
                if ($imagePath && !filter_var($imagePath, FILTER_VALIDATE_URL)) {
                    \Storage::disk('public')->delete($imagePath);
                }
                $this->incrementCacheVersion();
            });

            return (bool) $deleted;
        });
    }
}
