<?php
namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Conversation;
use Illuminate\Support\Facades\Auth;


class ServiceController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $services = Service::where('user_id', $user->id)
            ->select('id', 'title', 'description', 'price', 'category', 'images')
            ->get();

        $orders = Order::where('user_id', auth()->id())
        ->with(['service', 'freelancer'])
        ->select('id', 'service_id', 'freelancer_id', 'price', 'status', 'created_at')
        ->get()
        ->map(function ($order) {
            return [
                'id' => $order->id,
                'price' => number_format($order->price, 2, '.', ' '),
                'status' => $order->status,
                'service' => [
                    'id' => $order->service->id,
                    'title' => $order->service->title,
                    'description' => $order->service->description,
                    'images' => $order->service->images,
                ],
                'freelancer' => [
                    'id' => $order->freelancer->id,
                    'name' => $order->freelancer->name,
                    'img' => $order->freelancer->img ?? '/img/profileshow.png',
                ],
            ];
        });


        return Inertia::render('Services/Index', [
            'auth' => ['user' => $user],
            'services' => $services,
            'orders' => $orders,
        ]);
    }

    public function create()
    {
        return Inertia::render('Services/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric|max:1000000',
            'images.*' => 'nullable|image|max:2048', 
        ]);

        $service = new Service();
        $service->title = $request->title;
        $service->category = $request->category;
        $service->description = $request->description;
        $service->price = $request->price;
        $service->user_id = auth()->id();
        $service->save();

        $imagePaths = [];
        if ($request->hasFile('images')) {
            $directoryPath = public_path("/img/services/{$service->id}");
            if (!file_exists($directoryPath)) {
                mkdir($directoryPath, 0755, true);
            }
            foreach ($request->file('images') as $image) {
                $imageName = now()->format('Y-m-d_His') . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $image->move($directoryPath, $imageName);
                $imagePaths[] = "/img/services/{$service->id}/{$imageName}";
            }
        }

        $service->images = json_encode($imagePaths);
        $service->save();

        return redirect()->route('profile.index');
    }

    public function edit(Service $service)
    {
        if ($service->user_id !== auth()->id()) {
            abort(403);
        }
        return Inertia::render('Services/Edit', ['service' => $service]);
    }

    public function update(Request $request, Service $service)
    {
        if ($service->user_id !== auth()->id()) {
            abort(403);
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|max:1000000',
            'category' => 'required|string|max:255',
            'images.*' => 'nullable|image|max:2048',
        ]);

        $service->title = $request->title;
        $service->description = $request->description;
        $service->price = $request->price;
        $service->category = $request->category;

        $imagePaths = json_decode($service->images, true) ?? [];
        if ($request->hasFile('images')) {
            // Удаляем старые изображения
            foreach ($imagePaths as $oldImage) {
                $filePath = public_path($oldImage);
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }
            $imagePaths = [];

            $directoryPath = public_path("/img/services/{$service->id}");
            if (!file_exists($directoryPath)) {
                mkdir($directoryPath, 0755, true);
            }

            foreach ($request->file('images') as $image) {
                $imageName = now()->format('Y-m-d_His') . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
                $image->move($directoryPath, $imageName);
                $imagePaths[] = "img/services/{$service->id}/{$imageName}";
            }
        }

        $service->images = json_encode($imagePaths);
        $service->save();

        return redirect()->route('profile.index');
    }
 

    public function show(Service $service)
    {
        $service->load('user'); // Загружаем данные пользователя

        return Inertia::render('Services/Show', [
            'auth' => Auth::user(),
            'service' => [
                'id' => $service->id,
                'title' => $service->title,
                'description' => $service->description,
                'price' => $service->price,
                'category' => $service->category,
                'images' => $service->images, 
                'rating' => $service->rating,
                'reviews_count' => $service->reviews_count ?? 0,
                'execution_days' => $service->execution_days ?? 1,
                'completed_orders' => $service->completed_orders ?? 0,
                'orders_in_progress' => $service->orders_in_progress ?? 0,
                'user' => [
                    'id' => $service->user->id,
                    'name' => $service->user->name,
                    'img' => $service->user->img,
                ],
            ],
            'order' => $service->orders()->where('user_id', Auth::id())->latest()->first(),
        ]);
    }
    
    

    public function order(Request $request, Service $service)
    {
        $request->validate([
            'details' => 'nullable|string|max:1000',
        ]);
    
        if (!auth()->check()) {
            return redirect()->route('login');
        }
    
        $orderdb = Order::where([
            'user_id' => auth()->id(),
            'service_id' => $service->id,
            'status' => 'Выполняется'
        ])->exists();
    
        if ($orderdb) {
        return redirect()->route('service');
        }
        $user = Auth()->user()->is_blocked;
        if ($user === true) {
            return redirect()->route('profile.index');
            }

        $order = Order::create([
            'user_id' => auth()->id(),
            'service_id' => $service->id,
            'freelancer_id' => $service->user_id,
            'price' => $service->price,
            'status' => 'Выполняется',
            'details' => $request->details,
        ]);
    
        Conversation::create([
            'order_id' => $order->id,
            'user_one_id' => min($order->user_id, $order->freelancer_id),
            'user_two_id' => max($order->user_id, $order->freelancer_id),
        ]);
    
        return redirect()->route('orders.show', $order);
    }
    public function suggestions(Request $request)
    {
        $query = $request->input('query', '');
        $suggestions = [];

        if ($query) {
            $categories = [
                ['value' => 'web', 'name' => 'Создание сайтов'],
                ['value' => 'design', 'name' => 'Дизайн'],
                ['value' => 'seo', 'name' => 'SEO и трафик'],
                ['value' => 'smm', 'name' => 'Соцсети и реклама'],
                ['value' => 'text', 'name' => 'Тексты и переводы'],
                ['value' => 'media', 'name' => 'Аудио, видео, съемка'],
            ];

            $matchingCategories = array_filter($categories, function ($category) use ($query) {
                return stripos($category['name'], $query) !== false || stripos($category['value'], $query) !== false;
            });

            foreach ($matchingCategories as $category) {
                $suggestions[] = [
                    'type' => 'category',
                    'name' => $category['name'],
                    'value' => $category['value'],
                ];
            }

            $services = Service::where('title', 'like', '%' . $query . '%')
                ->take(5)
                ->get(['title'])
                ->map(function ($service) {
                    return [
                        'type' => 'service',
                        'name' => $service->title,
                    ];
                })
                ->toArray();

            $suggestions = array_merge($suggestions, $services);
        }

        return response()->json($suggestions);
    }

    public function search(Request $request)
    {
        $category = $request->input('category', '');
        $search = $request->input('search', '');
        $page = $request->input('page', 1);

        $query = Service::query()->with('user');

        if ($category) {
            $query->where('category', $category);
        }

        if ($search) {
            $query->where('title', 'like', '%' . $search . '%');
        }

        $services = $query->paginate(10, ['*'], 'page', $page);

        $formattedServices = $services->map(function ($service) {
            return [
                'id' => $service->id,
                'title' => $service->title,
                'price' => $service->price,
                'category' => $service->category,
                'images' => $service->images,
                'rating' => $service->rating,
                'reviews_count' => $service->reviews_count ?? 0,
                'user' => [
                    'id' => $service->user->id,
                    'name' => $service->user->name,
                    'img' => $service->img,
                ],
            ];
        });

        return Inertia::render('Services/Search', [
            'services' => [
                'data' => $formattedServices,
                'current_page' => $services->currentPage(),
                'last_page' => $services->lastPage(),
                'per_page' => $services->perPage(),
                'total' => $services->total(),
            ],
            'filters' => [
                'category' => $category,
                'search' => $search,
            ],
               'auth' => Auth::user(),
        ]);
    }
    
    public function destroy(Service $service)
    {
        if ($service->user_id !== auth()->id()) {
            abort(403);
        }
        if ($service->images) {
            $imagePaths = json_decode($service->images, true) ?? [];
                foreach ($imagePaths as $oldImage) {
                    $filePath = public_path($oldImage);
                    if (file_exists($filePath)) {
                        unlink($filePath);
                    }
                }
        }
        $service->delete();
        return redirect()->route('profile.index');
    }

}