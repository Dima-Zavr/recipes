import { Button } from "../Button/Button_components";
import styled from "styled-components";

export const FileInput = styled.input`
    display: none;
`;
export const UploadButton = styled(Button)`
    width: auto;
    height: auto;
    line-height: 14px;
    padding: 12px;
    font-size: 14px;
    font-weight: 400;
    margin-top: 8px;
    align-self: flex-start;
`;
export const List = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 16px;
`;
export const Item = styled.div`
    position: relative;
    width: 120px;
    height: 120px;
`;
export const Preview = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    box-sizing: border-box;
`;
export const Close = styled.button`
    position: absolute;
    top: 4px;
    right: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.fontPrimary};
    color: ${({ theme }) => theme.colors.font};
    cursor: pointer;

    &:hover {
        color: red;
    }
`;
