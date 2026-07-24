CREATE TABLE roles(

id SERIAL PRIMARY KEY,

name VARCHAR(50)

);

CREATE TABLE users(

id SERIAL PRIMARY KEY,

name VARCHAR(100),

email VARCHAR(200) UNIQUE,

password TEXT,

role INTEGER REFERENCES roles(id),

status BOOLEAN DEFAULT TRUE,

created_at TIMESTAMP DEFAULT NOW(),

updated_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE permissions(

id SERIAL PRIMARY KEY,

permission_name VARCHAR(100),

module VARCHAR(100)

);

CREATE TABLE user_sessions(

id SERIAL PRIMARY KEY,

token TEXT,

login_time TIMESTAMP,

expiry TIMESTAMP

);


-- ===========================================
-- Documents Table
-- ===========================================

CREATE TABLE documents (

    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    title VARCHAR(255) NOT NULL,

    file_name VARCHAR(255) NOT NULL,

    document_type VARCHAR(50) NOT NULL,

    file_size BIGINT NOT NULL,

    status VARCHAR(50) DEFAULT 'Uploaded',

    version INTEGER DEFAULT 1,

    is_deleted BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ===========================================
-- Document Chunks
-- ===========================================

CREATE TABLE document_chunks (

    id SERIAL PRIMARY KEY,

    document_id INTEGER NOT NULL,

    chunk_number INTEGER NOT NULL,

    chunk_text TEXT NOT NULL,

    page_number INTEGER,

    embedding_model VARCHAR(150),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_document

        FOREIGN KEY(document_id)

        REFERENCES documents(id)

        ON DELETE CASCADE

);

-- ===========================================
-- Knowledge Sources
-- ===========================================

CREATE TABLE knowledge_sources (

    id SERIAL PRIMARY KEY,

    document_id INTEGER NOT NULL,

    source_name VARCHAR(255),

    section VARCHAR(255),

    page INTEGER,

    metadata JSONB,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_source_document

        FOREIGN KEY(document_id)

        REFERENCES documents(id)

        ON DELETE CASCADE

);

-- ==============================
-- Indexes
-- ==============================

CREATE INDEX idx_documents_user
ON documents(user_id);

CREATE INDEX idx_documents_status
ON documents(status);

CREATE INDEX idx_document_chunks_document
ON document_chunks(document_id);

CREATE INDEX idx_document_chunks_page
ON document_chunks(page_number);

CREATE INDEX idx_sources_document
ON knowledge_sources(document_id);