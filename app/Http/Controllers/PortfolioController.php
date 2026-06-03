<?php
namespace App\Http\Controllers;

use App\Models\Portfolio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function create()
    {
        return Inertia::render('Portfolio/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'image' => 'nullable|image|max:2048', // Изображение до 2 МБ
        ]);

        $portfolio = new Portfolio();
        $portfolio->title = $request->title;
        $portfolio->user_id = Auth::id();
        $user = Auth::id();

        $portfolio->save();

        if ($request->hasFile('image')) {
            $directoryPath = public_path("/img/portfolio/{$user}");

            if (!file_exists($directoryPath)) {
                mkdir($directoryPath, 0755, true);
            }

            $image = $request->file('image');
            $imageName = now()->format('Y-m-d_His') . '.' . $image->getClientOriginalExtension();
            $image->move($directoryPath, $imageName);

            $portfolio->image = "/img/portfolio/{$user}/{$imageName}";
            $portfolio->save();
        }

        return redirect()->route('profile.index')->with('success', 'Проект портфолио создан!');
    }
    

    public function destroy(Portfolio $portfolio)
    {
        if ($portfolio->user_id !== Auth::id()) {
        
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        if ($portfolio->image && file_exists(public_path($portfolio->image))) {
            unlink(public_path($portfolio->image));
        }

        $portfolio->delete();

        return redirect()->route('profile.index')->with('success', 'Портфолио удалено!');
    }
}