import axios from "axios";

export const getFoods = async (search) =>
  fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`,
    { next: { revalidate: 15 } }
  )
    .then((res) => res.json())
    .then((data) => data.foods);

export const getFood = async (id) =>
  axios
    .get(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then(async (res) => res.data.details);

export const getReviews = async () =>
  axios
    .get("https://taxi-kitchen-api.vercel.app/api/v1/reviews")
    .then(async (res) => res.data.reviews);

export const getFeedbacks = async () =>
  fetch("http://localhost:3000/api/feedbacks", {
    cache: "force-cache",
    next: { revalidate: 60 },
  })
    .then((res) => res.json())
    .then((data) => data.feedbacks);
