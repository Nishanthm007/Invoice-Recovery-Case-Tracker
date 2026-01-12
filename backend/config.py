from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "mysql+pymysql://root:password@localhost:3306/payassured"
    cors_origins: str = "http://localhost:5173,http://localhost:3000"
    
    class Config:
        env_file = ".env"
        case_sensitive = False
    
    def get_cors_origins_list(self):
        return [origin.strip() for origin in self.cors_origins.split(',')]

settings = Settings()
