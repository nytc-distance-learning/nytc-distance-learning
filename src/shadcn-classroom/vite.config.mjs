import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({define:{'process.env.NODE_ENV':JSON.stringify('production')},resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},plugins:[react(),tailwindcss()],build:{lib:{entry:'src/main.jsx',name:'GraysonShadcnClassroom',formats:['iife'],fileName:()=> 'shadcn-classroom.js',cssFileName:'shadcn-classroom'},outDir:'dist',emptyOutDir:true,sourcemap:false,cssCodeSplit:false}});