<template>
  <main class="indexLayout">
    <aside class="sidebarLeft"></aside>

    <section class="feed">
      <div class="add-post-form" style="display: flex; justify-content: center; margin-bottom: 15px;">
        <button type="button" @click="logout">Logout</button>
      </div>

      <div
        v-for="post in posts"
        :key="post.id"
        class="post"
        style="cursor: pointer;"
        @click="openPost(post.id)"
      >
        <div class="postHeader" style="justify-content: flex-end;">
          <span class="post-date">{{ formatDate(post.date) }}</span>
        </div>
        <div class="post-body">
          <p class="post-text">{{ post.text }}</p>
        </div>
      </div>

      <div class="add-post-form" style="display: flex; justify-content: space-between; margin-top: 20px;">
        <button type="button" @click="goToAddPost">Add post</button>
        <button type="button" @click="deleteAllPosts">Delete all</button>
      </div>
    </section>

    <aside class="sidebarRight"></aside>
  </main>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      posts: [],
    };
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return '';
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    },
    async fetchPosts() {
      try {
        const res = await fetch('http://localhost:3000/api/posts', {
          credentials: 'include',
        });
        if (res.status === 401) {
          this.$router.push({ name: 'login' });
          return;
        }
        this.posts = await res.json();
      } catch (err) {
        console.error(err);
      }
    },
    openPost(id) {
      this.$router.push({ name: 'apost', params: { id } });
    },
    goToAddPost() {
      this.$router.push({ name: 'addpost' });
    },
    async deleteAllPosts() {
      try {
        const res = await fetch('http://localhost:3000/api/posts', {
          method: 'DELETE',
          credentials: 'include',
        });
        if (res.ok) {
          this.posts = [];
        }
      } catch (err) {
        console.error(err);
      }
    },
    async logout() {
      try {
        await fetch('http://localhost:3000/auth/logout', {
          credentials: 'include',
        });
      } finally {
        this.$router.push({ name: 'login' });
      }
    },
  },
  mounted() {
    this.fetchPosts();
  },
};
</script>