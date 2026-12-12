<template>
  <main class="contact-us-container">
    <h1>Contact Us</h1>
    <p>If you have any questions or feedback, please feel free to reach out to us using the form below.</p>
    <form class="contact-form">
      <div class="form-group">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" required />
      </div>
      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div class="form-group">
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="5" required></textarea>
      </div>
      <button type="submit">Submit</button>
    </form>
  </main>
</template>

<script>
export default {
  name: 'ContactUsView',
};
</script>