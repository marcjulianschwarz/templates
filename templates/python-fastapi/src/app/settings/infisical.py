import logging
import os

from infisical_sdk import InfisicalSDKClient

logger = logging.getLogger(__name__)


def inject_infisical_secrets(env: str | None) -> None:
    """Log into Infisical and inject all secrets for `env` into os.environ.

    Uses a machine (Universal Auth) identity to pull every secret for the given
    environment and set it as an environment variable. `os.environ.setdefault`
    means a value already set locally (e.g. in .env) always takes precedence, so
    local overrides keep working.

    If the INFISICAL_* credentials are not set, this is a no-op — handy for local
    dev where you may not have (or want) access to Infisical.
    """
    client_id = os.getenv("INFISICAL_CLIENT_ID", "")
    client_secret = os.getenv("INFISICAL_CLIENT_SECRET", "")
    project_id = os.getenv("INFISICAL_PROJECT_ID", "")
    infisical_host = os.getenv("INFISICAL_HOST", "")
    environment = os.getenv("INFISICAL_ENVIRONMENT", env or "dev")

    if not (client_id and client_secret and project_id):
        logger.warning("Infisical credentials not set, skipping secret injection")
        return

    client = InfisicalSDKClient(host=infisical_host)
    _ = client.auth.universal_auth.login(client_id=client_id, client_secret=client_secret)
    result = client.secrets.list_secrets(project_id=project_id, environment_slug=environment, secret_path="/")
    for secret in result.secrets:
        # setdefault -> a value already set locally (.env) takes precedence
        _ = os.environ.setdefault(secret.secretKey, secret.secretValue)

    logger.info("Injected %d secrets from Infisical (env=%s)", len(result.secrets), environment)
