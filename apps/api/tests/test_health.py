from collections.abc import AsyncIterator
from unittest.mock import AsyncMock, patch

import pytest
from httpx import ASGITransport, AsyncClient

from src.api.routes.health import API_VERSION
from src.main import app


@pytest.fixture
async def client() -> AsyncIterator[AsyncClient]:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


async def test_health_ok(client: AsyncClient) -> None:
    with patch("src.api.routes.health.ping", new=AsyncMock(return_value=True)):
        response = await client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "healthy",
        "database": "ok",
        "version": API_VERSION,
    }


async def test_health_degraded(client: AsyncClient) -> None:
    with patch("src.api.routes.health.ping", new=AsyncMock(return_value=False)):
        response = await client.get("/health")

    assert response.status_code == 503
    assert response.json() == {
        "status": "degraded",
        "database": "unreachable",
        "version": API_VERSION,
    }
