from asyncpg import Pool, create_pool

from src.core.config import settings

_pool: Pool | None = None


async def init_pool() -> None:
    global _pool
    if _pool is None:
        _pool = await create_pool(
            dsn=settings.dsn,
            min_size=1,
            max_size=5,
        )


async def close_pool() -> None:
    global _pool
    if _pool is not None:
        await _pool.close()
        _pool = None


async def ping() -> bool:
    if _pool is None:
        return False
    try:
        async with _pool.acquire() as conn:
            await conn.fetchval("SELECT 1")
        return True
    except Exception:
        return False
