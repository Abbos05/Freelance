<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['user_id', 'conversation_id', 'chat_id', 'body', 'file', 'file_mime_type'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function conversation()
    {
        return $this->belongsTo(Conversation::class);
    }

    public function chat()
    {
        return $this->belongsTo(Chat::class);
    }
}