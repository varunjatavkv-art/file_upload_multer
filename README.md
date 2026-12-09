# File Upload with Multer

A small Node.js / Express project that demonstrates single-file uploads using [Multer](https://github.com/expressjs/multer). Uploaded files are stored on disk in `uploads/`, and their name and path are saved to MongoDB through Mongoose. The code follows an MVC-style layout and uses EJS for the upload page.

## Tech Stack

- Node.js (ES modules)
- Express 5
- Multer 2 (disk storage)
- MongoDB with Mongoose 9
- EJS (view engine)
- dotenv, nodemon

## Project Structure

```
.
├── index.js                     # App entry point: middleware, DB connection, routes
├── controller/
│   └── profile_image.js         # Upload handler: saves file metadata to MongoDB
├── db/
│   └── connection.js            # Mongoose connection helper
├── middlewares/
│   └── profile_image.js         # Multer config (disk storage, filename strategy)
├── models/
│   └── file_upload.js           # Mongoose schema: fileName, filePath
├── routes/
│   └── profile_image.js         # POST /api/upload route
├── views/
│   └── homepage.ejs             # Upload form
└── uploads/                     # Uploaded files are stored here
```

## Getting Started

### Prerequisites

- Node.js 18+
- A running MongoDB instance (local or Atlas)

### Installation

```bash
git clone https://github.com/varunjatavkv-art/file_upload_multer.git
cd file_upload_multer
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/file_upload
```

| Variable    | Required | Description                         |
| ----------- | -------- | ----------------------------------- |
| `PORT`      | No       | Server port (defaults to `8080`)    |
| `MONGO_URI` | Yes      | MongoDB connection string           |

### Run

```bash
npm start
```

This starts the server with nodemon. Open http://localhost:8080.

## Usage

1. Open the home page and choose a file with the form.
2. Click **Upload**.
3. The file is saved to `uploads/` as `<timestamp>-<originalname>`, and a document with `fileName` and `filePath` is stored in MongoDB.
4. You are redirected back to the home page.

## API

### `POST /api/upload`

Uploads a single file.

- **Content-Type:** `multipart/form-data`
- **Field name:** `profileImage`

| Status | Meaning                                 |
| ------ | --------------------------------------- |
| 302    | Upload succeeded, redirect to `/`       |
| 400    | No file uploaded                        |
| 500    | Internal server error                   |

Example:

```bash
curl -F "profileImage=@./photo.png" http://localhost:8080/api/upload
```

## Data Model

`fileUpload` collection:

| Field      | Type   | Required | Description                         |
| ---------- | ------ | -------- | ----------------------------------- |
| `fileName` | String | Yes      | Stored filename (timestamp-prefixed) |
| `filePath` | String | Yes      | Path of the file on disk            |

## License

ISC
