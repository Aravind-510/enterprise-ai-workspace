CREATE TABLE conversations (

    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    title VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (

    id SERIAL PRIMARY KEY,

    conversation_id INTEGER NOT NULL,

    role VARCHAR(20) NOT NULL,

    content TEXT NOT NULL,

    token_count INTEGER DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_conversation
    FOREIGN KEY (conversation_id)
    REFERENCES conversations(id)
    ON DELETE CASCADE
);

CREATE TABLE prompt_templates (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100) UNIQUE NOT NULL,

    system_prompt TEXT NOT NULL,

    description TEXT,

    status BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_user
ON conversations(user_id);

CREATE INDEX idx_conversation
ON messages(conversation_id);

CREATE INDEX idx_prompt
ON prompt_templates(name);

ALTER TABLE messages
ADD CONSTRAINT role_check
CHECK (role IN ('system','user','assistant'));