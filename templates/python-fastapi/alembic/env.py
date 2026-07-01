import sys
from logging.config import fileConfig
from pathlib import Path

from sqlalchemy import engine_from_config, pool

from alembic import context

# Make the application package importable (code lives under src/).
_SRC = Path(__file__).resolve().parents[1] / "src"
if str(_SRC) not in sys.path:
    sys.path.insert(0, str(_SRC))

from app.database.session import Base, _build_sync_db_url  # noqa: E402
from app.settings import settings  # noqa: E402

# Import all modules that define ORM models so they register on Base.metadata.
# Autogenerate can only see tables that have been imported here.
from app.features.sample import sample_models  # noqa: E402, F401

# Alembic Config object, provides access to values in alembic.ini.
config = context.config

# Inject the runtime database URL from settings (overrides alembic.ini).
config.set_main_option("sqlalchemy.url", _build_sync_db_url())

# Interpret the config file for Python logging.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode (emit SQL, no DBAPI needed)."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
        compare_server_default=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode against a live database connection."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            compare_type=True,
            compare_server_default=True,
        )

        with context.begin_transaction():
            context.run_migrations()


# Imported so a missing/invalid env fails loudly at config time.
_ = settings

if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
