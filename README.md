# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Integrasi Backend (Tugas Bab 9)

Halaman **Available Pets** memuat komponen `PetsManager` (`src/components/PetsManager.jsx`) yang terhubung ke backend NestJS lewat `src/services/api.js`: menampilkan, menambah, mengubah, dan menghapus data hewan.

```bash
# 1. Jalankan backend dulu (repo pet-adoptions-backend)
npm install --legacy-peer-deps && npm run start:dev    # http://localhost:3000

# 2. Jalankan frontend
cp .env.example .env     # opsional, default sudah http://localhost:3000
npm install
npm run dev              # http://localhost:5173/#pets
```
