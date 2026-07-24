from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    ForeignKey,
    BigInteger,
    DateTime,
    JSON,
)

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func

from app.database import Base


class Document(Base):

    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)

    title = Column(String(255), nullable=False)

    file_name = Column(String(255), nullable=False)

    document_type = Column(String(50))

    file_size = Column(BigInteger)

    status = Column(String(50), default="Uploaded")

    version = Column(Integer, default=1)

    is_deleted = Column(Boolean, default=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    chunks = relationship(
        "DocumentChunk",
        back_populates="document",
        cascade="all, delete",
    )

    sources = relationship(
        "KnowledgeSource",
        back_populates="document",
        cascade="all, delete",
    )


class DocumentChunk(Base):

    __tablename__ = "document_chunks"

    id = Column(Integer, primary_key=True, index=True)

    document_id = Column(
        Integer,
        ForeignKey("documents.id", ondelete="CASCADE"),
    )

    chunk_number = Column(Integer)

    chunk_text = Column(Text)

    page_number = Column(Integer)

    embedding_model = Column(String(150))

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    document = relationship(
        "Document",
        back_populates="chunks",
    )


class KnowledgeSource(Base):

    __tablename__ = "knowledge_sources"

    id = Column(Integer, primary_key=True, index=True)

    document_id = Column(
        Integer,
        ForeignKey("documents.id", ondelete="CASCADE"),
    )

    source_name = Column(String(255))

    section = Column(String(255))

    page = Column(Integer)

    metadata = Column(JSON)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    document = relationship(
        "Document",
        back_populates="sources",
    )