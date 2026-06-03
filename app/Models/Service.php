<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Service extends Model
{   
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'price',
        'images',
        'category',
        'rating',
        'is_active',
    ];

    protected $casts = [
        'images' => 'array', // Автоматически декодирует JSON в массив
        'is_active' => 'boolean',
        'price' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function getRatingAttribute()
    {
        return 4.9; // Заглушка
    }

    public function getReviewsCountAttribute()
    {
        return 5; // Заглушка
    }

    public function getExecutionDaysAttribute()
    {
        return 1; // Заглушка
    }

    public function getCompletedOrdersAttribute()
    {
        return 1; // Заглушка
    }

    public function getOrdersInProgressAttribute()
    {
        return 0; // Заглушка
    }
}