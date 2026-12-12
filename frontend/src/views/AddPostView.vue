<template>
  <div class="login-container">
    <h1>Add Post</h1>
    <form class="add-post-form" @submit.prevent="addPost">
      <div class="form-row">
        <label for="body">Body</label>
        <textarea
          id="body"
          placeholder="Body"
          v-model="text"
          required
        ></textarea>
      </div>
      <div class="submit-row">
        <button type="submit">Add</button>
      </div>
    </form>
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