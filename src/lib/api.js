import axios from "axios";

export const getFoods = async () =>
  axios
    .get(" https://taxi-kitchen-api.vercel.app/api/v1/foods/random")
    .then(async (res) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return res.data.foods;
    });

export const getFood = async (id) =>
  axios
    .get(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then(async (res) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return res.data.details;
    });
