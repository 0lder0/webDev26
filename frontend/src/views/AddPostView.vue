<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <h2 class="card-title">Add Post</h2>
      <form @submit.prevent="addPost">
        <div class="auth-row">
          <label for="post-body">Body</label>
          <input
            id="post-body"
            type="text"
            placeholder="body"
            v-model="text"
            required
          />
        </div>

        <div class="auth-actions">
          <button type="submit" class="pill-btn">Add</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AddPostView',
  data() {
    return {
      text: '',
    };
  },
  methods: {
    async addPost() {
      if (!this.text.trim()) return;
      try {
        const res = await fetch('http://localhost:3000/api/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ text: this.text }),
        });
        if (res.ok) {
          this.$router.push({ name: 'home' });
        }
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>