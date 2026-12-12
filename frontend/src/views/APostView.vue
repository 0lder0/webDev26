<template>
  <div class="auth-wrapper">
    <div class="auth-card">
      <h2 class="card-title">A Post</h2>
      <form @submit.prevent="updatePost">
        <div class="auth-row">
          <label for="edit-body">Body</label>
          <input
            id="edit-body"
            type="text"
            placeholder="body"
            v-model="text"
            required
          />
        </div>

        <div class="auth-actions">
          <button type="submit" class="pill-btn">Update</button>
          <button type="button" class="pill-btn" @click="deletePost">
            Delete
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'APostView',
  data() {
    return {
      text: '',
    };
  },
  methods: {
    async fetchSinglePost() {
      const id = this.$route.params.id;
      try {
        const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          this.text = data.text;
        } else {
          this.$router.push({ name: 'home' });
        }
      } catch (err) {
        console.error(err);
      }
    },
    async updatePost() {
      const id = this.$route.params.id;
      try {
        const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
          method: 'PUT',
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
    async deletePost() {
      const id = this.$route.params.id;
      try {
        const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        if (res.ok) {
          this.$router.push({ name: 'home' });
        }
      } catch (err) {
        console.error(err);
      }
    },
  },
  mounted() {
    this.fetchSinglePost();
  },
};
</script>