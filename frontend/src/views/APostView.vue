<template>
  <div class="login-container">
    <h1>A Post</h1>
    <form class="add-post-form" @submit.prevent="updatePost">
      <div class="form-row">
        <label for="body">Body</label>
        <textarea
          id="body"
          placeholder="Body"
          v-model="text"
          required
        ></textarea>
      </div>
      <div class="submit-row" style="gap: 15px;">
        <button type="submit">Update</button>
        <button type="button" @click="deletePost">Delete</button>
      </div>
    </form>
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