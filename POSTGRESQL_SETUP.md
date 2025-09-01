# PostgreSQL Setup Guide for FinanceGPT

## 🎯 Overview

This guide will help you set up FinanceGPT with PostgreSQL instead of SQLite. PostgreSQL is a powerful, open-source relational database that's perfect for production applications.

## 🚀 Quick Start (Recommended)

### Option 1: Docker Compose (Easiest)

1. **Start PostgreSQL with Docker:**
   ```bash
   docker-compose up -d postgres
   ```

2. **Run the PostgreSQL setup:**
   ```bash
   chmod +x setup_postgres.sh
   ./setup_postgres.sh
   ```

### Option 2: Manual PostgreSQL Installation

1. **Install PostgreSQL:**
   - **macOS:** `brew install postgresql`
   - **Ubuntu/Debian:** `sudo apt-get install postgresql postgresql-contrib`
   - **Windows:** Download from [postgresql.org](https://www.postgresql.org/download/windows/)

2. **Start PostgreSQL service:**
   ```bash
   # macOS
   brew services start postgresql
   
   # Ubuntu/Debian
   sudo systemctl start postgresql
   sudo systemctl enable postgresql
   ```

3. **Create database and user:**
   ```bash
   cd backend
   python3 setup_postgres.py
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` directory:

```bash
# Copy the example file
cp env.example .env

# Edit with your PostgreSQL settings
nano .env
```

**Default Configuration:**
```env
# Database connection
DATABASE_URL=postgresql://postgres:password@localhost:5432/financegpt

# Individual parameters (alternative)
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=financegpt
```

### Customizing Database Settings

**Change Password:**
```env
POSTGRES_PASSWORD=your_secure_password
```

**Change Host/Port:**
```env
POSTGRES_HOST=your_host_ip
POSTGRES_PORT=5433
```

**Change Database Name:**
```env
POSTGRES_DB=your_database_name
```

## 🐳 Docker Setup Details

### Docker Compose Services

The `docker-compose.yml` file includes:

- **PostgreSQL 15** - Main database
- **pgAdmin 4** - Web-based database management (optional)

### Accessing pgAdmin

1. **Start pgAdmin:**
   ```bash
   docker-compose up -d pgadmin
   ```

2. **Access pgAdmin:**
   - URL: http://localhost:8080
   - Email: admin@financegpt.com
   - Password: admin

3. **Connect to PostgreSQL:**
   - Host: postgres (container name)
   - Port: 5432
   - Username: postgres
   - Password: password

## 🔍 Verification

### Test Database Connection

```bash
cd backend
python3 -c "from models.database import test_connection; test_connection()"
```

### Check Running Services

```bash
# Check Docker containers
docker ps

# Check PostgreSQL logs
docker logs financegpt-postgres

# Check if port 5432 is listening
netstat -an | grep 5432
```

## 🚨 Troubleshooting

### Common Issues

#### 1. Connection Refused
```bash
❌ Connection failed: connection to server at localhost (127.0.0.1), port 5432 failed
```

**Solutions:**
- Check if PostgreSQL is running: `docker ps` or `brew services list`
- Verify port: `netstat -an | grep 5432`
- Check firewall settings

#### 2. Authentication Failed
```bash
❌ Connection failed: FATAL: password authentication failed
```

**Solutions:**
- Check password in `.env` file
- Reset PostgreSQL password:
  ```bash
  docker exec -it financegpt-postgres psql -U postgres
  ALTER USER postgres PASSWORD 'new_password';
  ```

#### 3. Database Does Not Exist
```bash
❌ Connection failed: FATAL: database "financegpt" does not exist
```

**Solutions:**
- Run setup script: `python3 setup_postgres.py`
- Create manually:
  ```bash
  docker exec -it financegpt-postgres psql -U postgres
  CREATE DATABASE financegpt;
  ```

#### 4. Port Already in Use
```bash
❌ Port 5432 is already in use
```

**Solutions:**
- Change port in `docker-compose.yml`:
  ```yaml
  ports:
    - "5433:5432"  # Use port 5433 on host
  ```
- Update `.env` file: `POSTGRES_PORT=5433`

### Debug Mode

Enable SQL query logging:

```python
# In backend/models/database.py
engine = create_engine(
    DATABASE_URL,
    echo=True,  # Enable SQL logging
    # ... other options
)
```

## 📊 Database Management

### Backup Database

```bash
# Using Docker
docker exec financegpt-postgres pg_dump -U postgres financegpt > backup.sql

# Using local PostgreSQL
pg_dump -h localhost -U postgres financegpt > backup.sql
```

### Restore Database

```bash
# Using Docker
docker exec -i financegpt-postgres psql -U postgres financegpt < backup.sql

# Using local PostgreSQL
psql -h localhost -U postgres financegpt < backup.sql
```

### Reset Database

```bash
# Drop and recreate
docker exec -it financegpt-postgres psql -U postgres
DROP DATABASE financegpt;
CREATE DATABASE financegpt;
\q

# Reinitialize with sample data
cd backend
python3 init_db.py
```

## 🔒 Security Considerations

### Production Settings

1. **Change default passwords**
2. **Use environment variables for secrets**
3. **Enable SSL connections**
4. **Restrict network access**
5. **Regular security updates**

### Example Production .env

```env
DATABASE_URL=postgresql://user:secure_password@localhost:5432/financegpt
POSTGRES_PASSWORD=very_secure_password
DEBUG=false
LOG_LEVEL=warning
```

## 📈 Performance Tuning

### PostgreSQL Configuration

```bash
# Access PostgreSQL configuration
docker exec -it financegpt-postgres bash
nano /var/lib/postgresql/data/postgresql.conf
```

**Key Settings:**
```conf
# Memory
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 4MB

# Connections
max_connections = 100

# Logging
log_statement = 'none'
log_min_duration_statement = 1000
```

### Connection Pooling

The application includes connection pooling:

```python
engine = create_engine(
    DATABASE_URL,
    pool_size=10,        # Number of connections to maintain
    max_overflow=20,     # Additional connections when pool is full
    pool_recycle=300,    # Recycle connections every 5 minutes
    pool_pre_ping=True   # Verify connections before use
)
```

## 🎉 Next Steps

After successful PostgreSQL setup:

1. **Test the API:**
   ```bash
   cd backend
   python3 test_api.py
   ```

2. **Start the backend:**
   ```bash
   python3 run_backend.py
   ```

3. **Access API docs:**
   - URL: http://localhost:8000/docs

4. **Test frontend integration:**
   - Start your React frontend
   - Verify data is loading from PostgreSQL

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 🆘 Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review PostgreSQL logs: `docker logs financegpt-postgres`
3. Verify environment variables: `echo $DATABASE_URL`
4. Test connection manually: `python3 -c "from models.database import test_connection; test_connection()"`

Your FinanceGPT application is now ready to use PostgreSQL! 🚀
