# testing-dashboard
## How to Run the Project

### 1. Run the .NET WebAPI

```bash
cd src/webapi/TestBoarding.WebApi
dotnet restore
dotnet run
```

The API will be available at `http://localhost:5000` and Swagger UI at `http://localhost:5000/swagger`.

### 2. Generate TypeScript Axios Client in SPA

In a separate terminal, run:

```bash
cd src/spa
npx swagger-typescript-api generate -p http://localhost:5000/swagger/v1/swagger.json -o src/api --axios
```

### 3. Run the React SPA

```bash
cd src/spa
npm install
npm run dev
```

Your SPA will be available at `http://localhost:5173`.

