<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use App\Http\Requests\EmailUpdateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Service;
use App\Models\Portfolio;

class ProfileController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $services = Service::where('user_id', $user->id)
            ->select('id', 'user_id', 'title', 'description', 'price', 'category', 'images')
            ->get();

        $portfolios = Portfolio::where('user_id', $user->id)
            ->select('id', 'title', 'image', 'user_id')
            ->get();

        return Inertia::render('Profile/Index', [
            'auth' => ['user' => $user],
            'services' => $services,
            'portfolios' => $portfolios,
            'users' => User::all(),
            'user' => $user,
        ]);
    }

    public function edit(Request $request)
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof \Illuminate\Contracts\Auth\MustVerifyEmail,
            'status' => session('status'),
            'auth' => ['user' => $request->user()],
        ]);
    }

    public function show(User $user)
    {
        $services = Service::where('user_id', $user->id)
            ->where('is_active', true)
            ->get();

        $portfolios = Portfolio::where('user_id', $user->id)
            ->select('id', 'title', 'image', 'user_id')
            ->get();

        return Inertia::render('Profile/Show', [
            'auth' => ['user' => Auth::user()],
            'portfolios' => $portfolios,
            'profileUser' => $user,
            'services' => $services,
        ]);
    }

    public function block(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Вы не можете заблокировать себя');
        }

        $user->update([
            'is_blocked' => !$user->is_blocked,
        ]);

        return back()->with('success', 'Статус блокировки пользователя изменен');
    }

    public function update(ProfileUpdateRequest $request)
    {
        $user = $request->user();
        $data = $request->validated();


        if ($request->hasFile('img')) {
            if ($user->img && $user->img !== '/img/service/users/avatar.svg') {
                $oldImagePath = public_path($user->img);
                if (file_exists($oldImagePath)) {
                    unlink($oldImagePath);
                }
            }

            $image = $request->file('img');
            $filename = now()->format('YmdHis') . '.' . $image->getClientOriginalExtension();
            $path = 'img/profile/' . $user->id;
            $fullPath = public_path($path);

            if (!file_exists($fullPath)) {
                mkdir($fullPath, 0755, true);
            }

            $image->move($fullPath, $filename);
            $data['img'] = "/$path/$filename";
        } else {
            unset($data['img']);
        }

        $user->fill($data);
        $user->save();

        return redirect()->route('profile.edit')->with('status', 'profile-updated');
    }

    public function updateEmail(EmailUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $data = $request->validated();

        $user->fill($data);
        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }
        $user->save();

        return Redirect::route('profile.edit')->with('status', 'email-updated');
    }

    public function destroy(Request $request, User $user = null): RedirectResponse
    {
        if ($user) {
            if ($user->role === 'admin') {
                return back()->with('error', 'Вы не можете удалить себя или админов');
            } elseif ($user->id === auth()->id()) {
                return back()->with('error', 'Вы не можете заблокировать себя');
            } elseif ($user->role !== 'admin') {
                $user->delete();
                return back()->with('success', 'Пользователь успешно удалён');
            }
        }

        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();
        Auth::logout();
        $user->delete();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return Redirect::to('/');
    }
}
