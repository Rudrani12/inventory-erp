<?php

namespace App\Http\Controllers;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index() {
        return Product::all();
    }

    public function store(Request $request) {
        $p = new Product();
        $p->name = $request->name;
        $p->price = $request->price;
        $p->quantity = 10;
        $p->save();
        return $p;
    }
}