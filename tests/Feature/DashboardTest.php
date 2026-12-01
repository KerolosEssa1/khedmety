<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_can_visit_the_dashboard()
    {
        $response = $this->get(route('dashboard'));
        $response->assertOk();
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertOk();
    }

    public function test_dashboard_is_the_central_control_panel_without_new_routes()
    {
        $response = $this->get(route('dashboard'));

        $response->assertOk()
            ->assertSee('لوحة التحكم المركزية')
            ->assertSee('data-dash-view="modules"', false)
            ->assertSee('data-dash-view="access"', false)
            ->assertSee('data-dash-view="users"', false)
            ->assertSee('data-dash-view="settings"', false)
            ->assertSee('data-dash-view="monitor"', false)
            ->assertSee('assets/css/dashboard/app.css')
            ->assertSee('assets/js/dashboard/app.js')
            ->assertSee(route('admin.home'))
            ->assertSee(route('home'));

        $this->assertSame(url('/dashboard'), route('dashboard'));
    }
}
