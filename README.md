# Inventory ERP Mini

A simple Inventory Management System built with Laravel + React.

## Features
- Add New Product (Name, Price, Quantity)
- View All Products List
- Laravel API + React Frontend
- MySQL Database

## Tech Stack
- Frontend: React + Vite
- Backend: Laravel + PHP
- Database: MySQL

## How To Run

### 1. Backend Setup
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve

### 2. Frontend Setup
cd frontend
npm install
npm run dev

Open in browser: http://localhost:5173

## API Endpoints
- GET /api/products - Get all products
- POST /api/products - Add new product

Example:
{
  "name": "Maggi",
  "price": 20,
  "quantity": 10
}

## Made By
Rudrani
