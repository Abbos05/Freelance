<?php

namespace App\Http\Controllers;

use App\Models\Module; 
use Illuminate\Http\Request;

class ModuleController extends Controller
{
    public function index()
    {
        return Module::all(); // Возвращаем все модули в формате JSON
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'user_id' => 'required|integer|exists:users,id', 
        ]);

        $module = Module::create([
            'name' => $request->name,
            'user_id' => $request->user_id,
        ]);

        return response()->json($module, 201); // Возвращаем созданный модуль с кодом 201
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'user_id' => 'required|integer|exists:users,id',
        ]);

        $module = Module::findOrFail($id); 
        $module->name = $request->name;
        $module->user_id = $request->user_id;
        $module->save();

        return response()->json($module); 
    }

    public function destroy($id)
    {
        $module = Module::findOrFail($id); 
        $module->delete();

        return response()->json(null, 204); 
    }
}
