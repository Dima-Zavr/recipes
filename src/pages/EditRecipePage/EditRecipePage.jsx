import { Button, DefaultButton } from "../../components/Button/Button_components";
import { Buttons, Inputs, MyForm } from "./EditRecipePage_components";

import { useDispatch } from "react-redux";
import { useLoaderData, useLocation, useNavigate } from "react-router-dom";
import { Formik } from "formik";
import * as yup from "yup";

import { api } from "../../api/api";
import { ArrayInput } from "../../components/ArrayInput/ArrayInput";
import { ImageInput } from "../../components/ImageInput/ImageInput";
import { Input } from "../../components/Input/Input";
import { PageLayout } from "../../components/PageLayout/PageLayout";
import { addMyRecipes } from "../../store/myRecipesSlice";

export const EditRecipePage = () => {
    const recipe = useLoaderData();
    const nav = useNavigate();
    const pathName = useLocation().pathname;
    const dispatch = useDispatch();

    const initialValues = {
        name: recipe?.name ? recipe.name : "",
        cook_time: recipe?.cook_time ? recipe.cook_time : "",
        calories: recipe?.calories ? recipe.calories : "",
        dishtypes: recipe?.dishtypes ? recipe.dishtypes : [],
        photos: recipe?.photos ? recipe.photos : [],
        ingredients: recipe?.ingredients ? recipe.ingredients : [],
        equipments: recipe?.equipments ? recipe.equipments : [],
        cook_steps: recipe?.cook_steps ? recipe.cook_steps : []
    };

    const onSubmit = (values) => {
        const formData = new FormData();

        Object.entries(values).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach((item) => formData.append(key, item));
            } else {
                formData.append(key, value);
            }
        });

        if (recipe?.id) {
            api.patch(
                "/recipes/update_recipe/" + recipe.id + "/",
                formData,
                localStorage.getItem("access_token")
            ).then();
            nav("/recipe/" + recipe.id, { replace: true });
        } else {
            api.post(
                "/recipes/create_recipe/",
                formData,
                localStorage.getItem("access_token")
            ).then();
            dispatch(addMyRecipes(values));
            nav("/recipe/" + recipe.id, { replace: true });
        }
    };

    const validationSchema = yup.object({
        name: yup
            .string()
            .max(100, "Слишком много символов!")
            .matches(/^[A-ZА-Я0-9- "]+$/i, "Недоступное название!")
            .required("Обязательное поле!"),
        cook_time: yup.number().required("Обязательное поле!"),
        calories: yup.number().required("Обязательное поле!"),
        dishtypes: yup.array().of(yup.string()).min(1, "Добавьте хотя бы один ингредиент"),
        photos: yup
            .array()
            .of(
                yup
                    .mixed()
                    .test(
                        "is-image",
                        "Можно загрузить только изображения",
                        (value) =>
                            typeof value === "string" ||
                            (value instanceof File && value.type.startsWith("image/"))
                    )
            )
            .min(1, "Добавьте хотя бы одно фото"),
        ingredients: yup.array().of(yup.string()).min(1, "Добавьте хотя бы один ингредиент"),
        equipments: yup.array().of(yup.string()).min(1, "Добавьте хотя бы одно оборудование"),
        cook_steps: yup.array().of(yup.string()).min(1, "Добавьте хотя бы один шаг приготовления")
    });

    return (
        <PageLayout>
            <Formik
                initialValues={initialValues}
                onSubmit={onSubmit}
                validationSchema={validationSchema}
            >
                {({ values, setFieldValue }) => (
                    <MyForm>
                        <h2>{pathName === "/addRecipe" ? "Создать" : "Редактировать"} рецепт</h2>
                        <Input
                            label="Название блюда"
                            type="text"
                            name="name"
                            placeholder="Введите название"
                        />
                        <Inputs>
                            <Input
                                label="Время приготовления"
                                type="number"
                                name="cook_time"
                                placeholder="Укажите время приготовления в минутах"
                            />
                            <Input
                                label="Количество каллорий"
                                type="number"
                                name="calories"
                                placeholder="Укажите количество каллорий"
                            />
                        </Inputs>
                        <ArrayInput
                            label="Тип блюда"
                            name="dishtypes"
                            values={values.dishtypes}
                            setFieldValue={setFieldValue}
                            placeholder="Введите тип блюда"
                        />
                        <ImageInput
                            label="Фотографии"
                            name="photos"
                            values={values.photos}
                            setFieldValue={setFieldValue}
                        />
                        <ArrayInput
                            label="Ингредиенты"
                            name="ingredients"
                            values={values.ingredients}
                            setFieldValue={setFieldValue}
                            placeholder="Укажите ингредиенты"
                        />
                        <ArrayInput
                            label="Оборудование"
                            name="equipments"
                            values={values.equipments}
                            setFieldValue={setFieldValue}
                            placeholder="Укажите оборудование"
                        />
                        <ArrayInput
                            label="Шаги по приготовлению"
                            name="cook_steps"
                            values={values.cook_steps}
                            setFieldValue={setFieldValue}
                            placeholder="Пропишите шаги по приготовлению"
                        />
                        <Buttons>
                            <DefaultButton
                                onClick={(event) => {
                                    event.preventDefault();
                                    nav(-1);
                                }}
                            >
                                Назад
                            </DefaultButton>
                            <Button type="submit">
                                {pathName === "/addRecipe" ? "Создать" : "Редактировать"}
                            </Button>
                        </Buttons>
                    </MyForm>
                )}
            </Formik>
        </PageLayout>
    );
};
