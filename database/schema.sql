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