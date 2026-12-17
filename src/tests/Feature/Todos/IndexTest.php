<?php

namespace Tests\Feature\Todos;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\Todo;
use App\Models\User;

class IndexTest extends TestCase
{
    use RefreshDatabase;
    
    public function test_ログイン状態でなくてもtodosがページに表示されること(): void
    {

        $user = User::factory()->create();

        // テスト用Todoを作成
        $todo = Todo::create([
            'user_id' => $user->id,
            'title' => 'テスト用のTodo',
        ]);

        // /todosにアクセス
        $response = $this->get('/todos');

        // HTTPステータス200が返ることを確認
        $response->assertStatus(200);

        // Todoが画面に渡されていること
        $response->assertInertia(fn ($page) => $page
            ->component('Todos/Index')
            ->has('todos', 1)
            ->where('todos.0.title', 'テスト用のTodo')
        );
    }
}
