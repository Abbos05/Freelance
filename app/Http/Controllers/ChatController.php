<?php
namespace App\Http\Controllers;

use App\Models\Conversation;
use App\Models\Message;
use App\Models\Chat;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class ChatController extends Controller
{
    protected function getConversations($userId)
    {
        return Conversation::where('user_one_id', $userId)
            ->orWhere('user_two_id', $userId)
            ->with(['messages' => function ($q) {
                $q->latest()->limit(1);
            }, 'order.service', 'chat'])
            ->get()
            ->map(function ($conv) use ($userId) {
                $partnerId = $conv->user_one_id === $userId ? $conv->user_two_id : $conv->user_one_id;
                return [
                    'conversation_id' => $conv->chat->id,
                    'partner' => \App\Models\User::find($partnerId)->only('id', 'name', 'img'),
                    'last_message' => optional($conv->messages->first())->body,
                    'order' => $conv->order ? [
                        'id' => $conv->order->id,
                        'service_title' => $conv->order->service->title,
                    ] : null,
                ];
            });
    }

    public function index()
    {
        $userId = Auth::id();
        $convs = $this->getConversations($userId);

        return Inertia::render('Chat/ChatPage', ['conversations' => $convs]);
    }

    public function show($chat)
    {
        $chat = Chat::with(['messages.user', 'conversation.order.service', 'conversation.userOne', 'conversation.userTwo'])->findOrFail($chat);
        $userId = Auth::id();
        $conversation = $chat->conversation;
        if ($conversation->user_one_id !== $userId && $conversation->user_two_id !== $userId) {
            abort(403, 'У вас нет доступа к этому чату');
        }

        $partner = $conversation->user_one_id === $userId ? $conversation->userTwo : $conversation->userOne;

        return Inertia::render('Chat/ChatPage', [
            'conversations' => $this->getConversations($userId),
            'chat' => array_merge($chat->toArray(), [
                'partner' => $partner->only('id', 'name', 'img'),
            ]),
            'messages' => $chat->messages->map(function ($msg) {
                return [
                    'id' => $msg->id,
                    'user_id' => $msg->user_id,
                    'user' => $msg->user->only('id', 'name', 'img'),
                    'body' => $msg->body,
                    'created_at' => $msg->created_at,
                    'file' => $msg->file ? [
                        'url' => asset($msg->file),
                        'name' => basename($msg->file),
                        'mime_type' => $msg->file_mime_type,
                    ] : null,
                ];
            }),
            'auth' => Auth::user(),
        ]);
    }

    public function store(Request $request)
    {

        $request->validate([
            'user_id' => 'required|exists:users,id',
            'order_id' => 'nullable|exists:orders,id',
        ]);
        $me = Auth::id();
        $other = $request->input('user_id');
        $orderId = $request->input('order_id');

        if ($me === $other) {
            return back()->withErrors(['error' => 'Нельзя создать чат с самим собой']);
        }

        if ($orderId) {
            $order = Order::findOrFail($orderId);
            if ($order->user_id !== $me && $order->freelancer_id !== $me) {
                return back()->withErrors(['error' => 'У вас нет доступа к этому заказу']);
            }
        }

        $query = Conversation::where('user_one_id', min($me, $other))
            ->where('user_two_id', max($me, $other));

        if ($orderId) {
            $query->where('order_id', $orderId);
        } else {
            $query->whereNull('order_id');
        }

        $conversation = $query->first();

        if (!$conversation) {
            $conversation = Conversation::create([
                'user_one_id' => min($me, $other),
                'user_two_id' => max($me, $other),
                'order_id' => $orderId,
            ]);
        }

        $chat = Chat::where('conversation_id', $conversation->id)->first();

        if (!$chat) {
            $chat = Chat::create([
                'conversation_id' => $conversation->id,
            ]);
        }

        return Inertia::location(route('chats.show', $chat->id));
    }

    public function send(Request $request, Chat $chat)
    {
        $data = $request->validate([
            'body' => 'nullable|string',
            'file' => 'nullable|file|mimes:doc,docx,pdf,jpg,png,fig|max:10240',
        ]);

        $userId = Auth::id();
        $conversation = $chat->conversation;
        if ($conversation->user_one_id !== $userId && $conversation->user_two_id !== $userId) {
            abort(403, 'У вас нет доступа к этому чату');
        }

        if (empty($data['body']) && empty($data['file'])) {
            return back()->withErrors(['error' => 'Сообщение или файл должны быть заполнены']);
        }

        $messageData = [
            'user_id' => $userId,
            'body' => $data['body'] ?? '',
            'conversation_id' => $chat->conversation_id,
            'chat_id' => $chat->id,
        ];

        if (!empty($data['file'])) {
            $file = $request->file('file');
            $filename = now()->format('YmdHis') . '.' . $file->getClientOriginalExtension();
            $path = "chat/{$userId}/file/{$filename}";

            // Сохраняем файл напрямую в public
            $newPath = $file->storeAs("chat/{$userId}/file", $filename, 'public');

            // Проверяем, сохранён ли файл
            if (!$newPath) {
                Log::error('Failed to store file', ['filename' => $filename]);
                return back()->withErrors(['file' => 'Не удалось сохранить файл']);
            }

            $messageData['file'] = "/{$newPath}";
            $messageData['file_mime_type'] = $file->getMimeType();

            Log::info('File uploaded', ['path' => $newPath, 'mime' => $file->getMimeType()]);
        } else {
            Log::info('No file uploaded');
        }

        $message = Message::create($messageData);
        Log::info('Message created', ['message_id' => $message->id, 'file' => $message->file]);

        return redirect()->route('chats.show', $chat->id);
    }
}