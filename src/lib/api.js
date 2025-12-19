import axios from "axios";

export const getFoods = async (search) =>
  axios
    .get(
      `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`
    )
    .then(async (res) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return res.data.foods;
    });

export const getFood = async (id) =>
  axios
    .get(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then(async (res) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return res.data.details;
    });

export const getReviews = async () =>
  axios
    .get("https://taxi-kitchen-api.vercel.app/api/v1/reviews")
    .then(async (res) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return res.data.reviews;
    });
