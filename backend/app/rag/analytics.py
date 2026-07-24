from datetime import datetime

from app.database import SessionLocal

from app.rag.models import Document, DocumentChunk


class KnowledgeAnalytics:


    def __init__(self):

        self.db = SessionLocal()



    # Documents uploaded

    def total_documents(self):

        return (

            self.db.query(Document)

            .filter(
                Document.deleted == False
            )

            .count()

        )



    # Chunks generated

    def total_chunks(self):

        return (

            self.db.query(DocumentChunk)

            .count()

        )



    # Embeddings generated

    def embedding_count(self):

        return (

            self.db.query(DocumentChunk)

            .filter(
                DocumentChunk.embedding_model != None
            )

            .count()

        )



    # Storage size

    def storage_usage(self):

        documents = (

            self.db.query(Document)

            .all()

        )


        total = 0


        for doc in documents:

            if doc.file_size:

                total += doc.file_size


        return total



    # Search requests
    # Placeholder until search logs table exists

    def search_requests(self):

        return 0



    # Average retrieval time
    # Placeholder

    def average_retrieval_time(self):

        return 0



    # Most queried documents
    # Placeholder

    def most_queried_documents(self):

        return []



    # Complete dashboard

    def dashboard(self):

        return {


            "documents_uploaded":

                self.total_documents(),



            "chunks_generated":

                self.total_chunks(),



            "embedding_count":

                self.embedding_count(),



            "storage_usage_bytes":

                self.storage_usage(),



            "search_requests":

                self.search_requests(),



            "average_retrieval_time":

                self.average_retrieval_time(),



            "most_queried_documents":

                self.most_queried_documents(),



            "generated_at":

                datetime.utcnow()

        }