<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Laravel\Fortify\Features;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered()
    {
        $response = $this->get(route('login'));

        $response->assertOk();
    }

    public function test_login_form_redirects_to_youth_app_without_backend_submission()
    {
        $response = $this->get(route('login'));

        $response->assertOk()
            ->assertSee('data-ui-redirect="'.route('youth.app').'"', false)
            ->assertSee('novalidate', false)
            ->assertDontSee('method="POST"', false);
    }

    public function test_youth_landing_routes_render_the_application()
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertSee('id="splash"', false)
            ->assertSee('id="s-app"', false)
            ->assertDontSee('id="s-auth"', false)
            ->assertDontSee('id="s-data"', false);

        $youth = $this->get(route('youth.app'));

        $youth->assertOk()
            ->assertSee('id="s-app"', false)
            ->assertSee('assets/js/youth/data.js', false)
            ->assertSee('id="v-home"', false)
            ->assertSee('id="v-chap"', false)
            ->assertSee('id="v-posts"', false)
            ->assertSee('id="v-shop"', false)
            ->assertSee('id="v-ranks"', false)
            ->assertSee('id="v-me"', false)
            ->assertDontSee('id="splash"', false)
            ->assertDontSee('id="s-auth"', false)
            ->assertDontSee('id="s-data"', false);

        foreach (['home', 'chap', 'posts', 'shop', 'me'] as $view) {
            $youth->assertSee('data-v="'.$view.'"', false);
        }

        foreach (['الرئيسية', 'الإصحاح', 'المنشورات', 'المتجر', 'حسابي'] as $label) {
            $youth->assertSee($label);
        }

        $this->assertStringContainsString("user:{name:'أندرو سامي',yr:'أولى'}", file_get_contents(public_path('assets/js/youth/data.js')));
    }

    public function test_portal_pages_are_accessible_to_guests()
    {
        $this->get('/settings')->assertRedirect('/settings/profile');
        $this->get(route('admin.home'))->assertOk();

        foreach (['dashboard', 'profile.edit', 'security.edit', 'appearance.edit'] as $route) {
            $this->get(route($route))->assertOk();
        }
    }

    public function test_users_can_authenticate_using_the_login_screen()
    {
        $user = User::factory()->create();

        $response = $this->post(route('login.store'), [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_users_with_two_factor_enabled_are_redirected_to_two_factor_challenge()
    {
        $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

        Features::twoFactorAuthentication([
            'confirm' => true,
            'confirmPassword' => true,
        ]);

        $user = User::factory()->withTwoFactor()->create();

        $response = $this->post(route('login'), [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $response->assertRedirect(route('two-factor.login'));
        $response->assertSessionHas('login.id', $user->id);
        $this->assertGuest();
    }

    public function test_users_can_not_authenticate_with_invalid_password()
    {
        $user = User::factory()->create();

        $this->post(route('login.store'), [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_users_can_logout()
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('logout'));

        $response->assertRedirect(route('home'));

        $this->assertGuest();
    }

    public function test_users_are_rate_limited()
    {
        $user = User::factory()->create();

        RateLimiter::increment(md5('login'.implode('|', [$user->email, '127.0.0.1'])), amount: 5);

        $response = $this->post(route('login.store'), [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $response->assertTooManyRequests();
    }
}
