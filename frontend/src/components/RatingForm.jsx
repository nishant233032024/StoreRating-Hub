const RatingForm = () => {
  return (
    <form style={{ display: "grid", gap: "12px", maxWidth: "400px" }}>
      <h3>Rate Store</h3>
      <input type="number" min="1" max="5" placeholder="Enter rating (1-5)" />
      <textarea placeholder="Write your review"></textarea>
      <button type="submit">Submit Rating</button>
    </form>
  );
};

export default RatingForm;
