# 🚀 Secure Storage

A full-stack file storage application built with React, TypeScript, Node.js, MongoDB, and Cloudinary.

🌐 Live Demo: https://securesstorage.netlify.app

![Secure Storage screenshot](img_1.png)

Secure Storage is a full-stack application that allows users to upload, manage and preview files in the cloud.
The project demonstrates practical experience with React, TypeScript, Node.js, MongoDB, Cloudinary, file processing, and REST API development.

## 🏗 Architecture

```text
React + TypeScript (Netlify)
            │
            ▼
      Express API
         (Render)
            │
     ┌──────┴──────┐
     ▼             ▼
MongoDB Atlas   Cloudinary
 Metadata       File Storage
```

## 🛠 Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- shadcn/ui (Radix)
- Sonner (toasts)
- React Dropzone
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Multer
- Cloudinary

## ✨ Features

### File Management
- Multi-file upload with Drag & Drop
- Remove files from the upload list before sending
- Rename files in a dialog
- File deletion with a confirmation dialog
- Copy file links to clipboard
- Automatic gallery refresh

### File Preview
- Images: inline preview
- Video and audio: built-in player
- PDF and documents: open in a new tab

### Search & Organization
- Server-side search by filename
- Server-side sorting (date and name)
- Server-side filtering by file type
- Server-side pagination
- Debounced search input

### User Experience
- Dark theme
- Toast notifications for success and errors
- Loading skeletons
- Empty state
- Responsive UI

### Backend
- Cloudinary integration
- MongoDB metadata storage
- File type and size validation
- Custom error handling
- Temporary upload files are cleaned up after each request

## 📁 Supported File Types

| Category  | Formats                       |
|-----------|-------------------------------|
| Images    | JPG / JPEG, PNG, GIF, WEBP, AVIF |
| Documents | PDF, TXT, DOC, DOCX, PPTX     |
| Audio     | MP3, WAV                      |
| Video     | MP4, MOV, WEBM                |

### Limits
- Max file size: **1 MB**
- Max files per upload: **10**

## 🔌 API

| Method | Endpoint      | Description |
|--------|---------------|-------------|
| GET    | `/files`      | List files. Query params: `page`, `limit`, `search`, `sort` (`newest`, `oldest`, `name-asc`, `name-desc`), `type` (`all`, `image`, `video`, `audio`, `document`) |
| POST   | `/upload`     | Upload files (`multipart/form-data`, field `files`, up to 10) |
| PATCH  | `/files/:id`  | Rename a file. Body: `{ "originalName": "new-name.png" }` |
| DELETE | `/files/:id`  | Delete a file from Cloudinary and MongoDB |

Errors are returned as `{ "code": "...", "message": "..." }`, for example `UNSUPPORTED_FILE_TYPE` or `MULTER_ERROR` (file too large).

## 📸 Application Flow

```text
Upload File
      ↓
React Dropzone
      ↓
Express + Multer (temp file in uploads/)
      ↓
Cloudinary Storage
      ↓
MongoDB Metadata
      ↓
Temp file removed
      ↓
Gallery Rendering
```

## 📂 Project Structure

```text
├── client/                  # React + Vite frontend
│   └── src/
│       ├── components/      # Gallery, FileCard, UploadFile, SkeletonCard
│       │   └── ui/          # shadcn/ui components
│       ├── lib/             # utils
│       ├── assets/          # background image
│       └── App.tsx          # state, data fetching, pagination
└── server/                  # Express API
    ├── index.js             # routes, Multer, Cloudinary, error handling
    ├── db.js                # MongoDB connection
    └── models/File.js       # file metadata schema
```

## 🚀 Local Setup

### 1. Backend

Create `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string

CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Then run:

```bash
cd server
npm install
npm run start
```

The API runs on http://localhost:4000.

### 2. Frontend

In `client/src/App.tsx`, set `baseURL` to `http://localhost:4000`, then run:

```bash
cd client
npm install
npm run dev
```

The app runs on http://localhost:5173.

## 🎯 Learning Goals

This project was created to practice:

- Full-stack development
- File uploads
- REST API
- MongoDB integration
- Cloudinary integration
- Server-side pagination, search, sorting and filtering
- Error handling
- React performance optimization
- State management
- UI component libraries (shadcn/ui)
- Production deployment
