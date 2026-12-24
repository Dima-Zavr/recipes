import * as I from "../Input/Input_components";
import * as S from "./ImageInput_components";

import React, { useEffect, useMemo, useRef } from "react";
import { ErrorMessage } from "formik";

import { CloseIcon } from "../../assets/CloseIcon";
import { PlusIcon } from "../../assets/PlusIcon";

const ImagePreview = ({ image, onDelete }) => {
    const isFile = image instanceof File;
    const src = useMemo(() => (isFile ? URL.createObjectURL(image) : image), [image, isFile]);

    useEffect(() => {
        return () => {
            if (isFile) {
                URL.revokeObjectURL(src);
            }
        };
    }, [isFile, src]);

    return (
        <S.Item>
            <S.Preview src={src} alt="Фото рецепта" />
            <S.Close type="button" onClick={onDelete} aria-label="Удалить фото">
                <CloseIcon />
            </S.Close>
        </S.Item>
    );
};

export const ImageInput = ({ label, name, values = [], setFieldValue, accept = "image/*" }) => {
    const inputRef = useRef(null);

    const handleChange = (event) => {
        const files = Array.from(event.target.files || []);
        if (files.length) {
            setFieldValue(name, [...values, ...files]);
        }
        event.target.value = "";
    };

    const handleDelete = (index) => {
        setFieldValue(
            name,
            values.filter((_, itemIndex) => itemIndex !== index)
        );
    };

    return (
        <I.Container>
            <I.Label htmlFor={name}>{label}</I.Label>
            <S.FileInput
                ref={inputRef}
                id={name}
                name={name}
                type="file"
                accept={accept}
                multiple
                onChange={handleChange}
            />
            <S.UploadButton type="button" onClick={() => inputRef.current?.click()}>
                <PlusIcon />
                Добавить фото
            </S.UploadButton>
            {values.length > 0 && (
                <S.List>
                    {values.map((image, index) => (
                        <ImagePreview
                            key={typeof image === "string" ? image : `${image.name}-${index}`}
                            image={image}
                            onDelete={() => handleDelete(index)}
                        />
                    ))}
                </S.List>
            )}
            <ErrorMessage name={name}>
                {(errorMessage) => <I.Error>{errorMessage}</I.Error>}
            </ErrorMessage>
        </I.Container>
    );
};
