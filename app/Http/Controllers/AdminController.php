<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Conversation;

class AdminController extends Controller
{
    public function index(Request $request)
    {
        $filter = $request->input('filter', 'All');

        $query = User::query();

        switch ($filter) {
            case 'Message':
                $query->whereHas('messages');
                break;
            case 'Blocked':
                $query->where('is_blocked', true);
                break;
            default:
                break;
        }

        $users = $query->get()->map(function ($user) {
            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'is_blocked' => $user->is_blocked,
                'numbertel' => $user->numbertel ?? 'Нет номера',
            ];
        });

        return Inertia::render('Admin/Index', [
            'users' => $users,
            'filter' => $filter,
        ]);
    }

    public function show(User $user)
    {
        return Inertia::render('Admin/Show', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'is_blocked' => $user->is_blocked,
                'numbertel' => $user->numbertel ?? 'Нет номера',
            ],
        ]);
    }

    public function chat(User $user)
    {
        $conversation = Conversation::where(function ($query) use ($user) {
            $query->where('user1_id', auth()->id())
                  ->where('user2_id', $user->id);
        })->orWhere(function ($query) use ($user) {
            $query->where('user1_id', $user->id)
                  ->where('user2_id', auth()->id());
        })->first();

        if (!$conversation) {
            $conversation = Conversation::create([
                'user1_id' => auth()->id(),
                'user2_id' => $user->id,
                'service_id' => null,
            ]);
        }

        return redirect()->route('chats', $conversation);
    }
}

