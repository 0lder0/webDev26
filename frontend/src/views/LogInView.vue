<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <form @submit.prevent="sendLoginRequest">
        <div class="auth-row">
          <label for="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            placeholder="Email"
            v-model="email"
            required
          />
        </div>

        <div class="auth-row">
          <label for="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Password"
            v-model="password"
            required
            @input="validatePassword"
          />
        </div>

        <div v-if="passwordErrors.length > 0" class="error-message">
          The password is not valid - {{ passwordErrors.join(', ') }}
        </div>
        <div v-if="serverError" class="error-message">
          {{ serverError }}
        </div>

        <div class="auth-actions">
          <button class="pill-btn" type="submit">Login</button>
          <span class="or-text">Or</span>
          <button class="pill-btn" type="button" @click="rerouteToSignUp">
            Signup
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LogInView',
  data() {
    return {
      email: '',
      password: '',
      passwordErrors: [],
      serverError: '',
    };
  },
  methods: {
    validatePassword() {
      const password = this.password;
      this.passwordErrors = [];

      if (!(password.length >= 8 && password.length < 15)) {
        this.passwordErrors.push(
          'The password should be of a specific length (at least 8 characters and less than 15 characters)'
        );
      }
      if (!/[A-Z]/.test(password)) {
        this.passwordErrors.push('Includes at least one uppercase alphabet character');
      }
      if ((password.match(/[a-z]/g) || []).length < 2) {
        this.passwordErrors.push('Includes at least two lowercase alphabet characters');
      }
      if (!/\d/.test(password)) {
        this.passwordErrors.push('Includes at least one numeric value');
      }
      if (!/^[A-Z]/.test(password)) {
        this.passwordErrors.push('It should start with an uppercase letter');
      }
      if (!/_/.test(password)) {
        this.passwordErrors.push('It should include the character "_"');
      }
      return this.passwordErrors.length === 0;
    },
    async sendLoginRequest() {
      this.serverError = '';
      if (!this.validatePassword()) return;

      const data = {
        email: this.email,
        password: this.password,
      };

      try {
        const response = await fetch('http://localhost:3000/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify(data),
        });

        const resData = await response.json();
        if (!response.ok) {
          this.serverError = resData.error || 'Invalid email or password';
          return;
        }

        this.$router.push('/');
      } catch (e) {
        console.error(e);
        this.serverError = 'Could not connect to server';
      }
    },
    rerouteToSignUp() {
      this.$router.push('/signup');
    },
  },
};
</script>