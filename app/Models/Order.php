<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = ['user_id', 'freelancer_id', 'service_id', 'price', 'status', 'execution_days'];
  
    public function user() {
        return $this->belongsTo(User::class);
    }
    public function freelancer()
    {
        return $this->belongsTo(User::class, 'freelancer_id');
    }

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}