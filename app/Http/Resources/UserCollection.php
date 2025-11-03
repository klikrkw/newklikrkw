<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserCollection extends JsonResource
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'telp_user' => $this->telp_user,
            'two_factor_code' => $this->two_factor_code,
            'two_factor_enabled' => $this->two_factor_enabled==1?true:false,
            'expires_at' => Carbon::parse($this->expires_at)->format('d M Y H:i:s'),
        ];
    }
}
