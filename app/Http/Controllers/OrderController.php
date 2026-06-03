<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Service;
use Illuminate\Container\Attributes\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function show($id)
    {
        $order = Order::with(['service', 'user', 'freelancer'])->findOrFail($id);

        if (!in_array(auth()->id(), [$order->user_id, $order->freelancer_id])) {
            abort(403);
        }
   
        return Inertia::render('Orders/Show', [
            'auth'  => auth()->user(),
            'order' => $order, 
        ]);
    }
    

    public function destroy(Order $order)
    {
        if ($order->user_id !== auth()->id()) {
            abort(403);
        }

        $order->delete();

        return redirect()->route('profile.index');
    }

    public function store(Request $request)
    {
       
        $data = $request->validate([
            'service_id' => 'required|exists:services,id',
            'price'      => 'required|numeric|min:0',
        ]);
        $service = \App\Models\Service::findOrFail($data['service_id']);
        
   
        $order = Order::create([
            'user_id'       => auth()->id(),
            'freelancer_id' => $service->user_id,
            'service_id'    => $service->id,
            'price'         => $data['price'],
            'status'        => 'pending',
        ]);

        return redirect()->route('orders.show', $order->id);
    }
}
