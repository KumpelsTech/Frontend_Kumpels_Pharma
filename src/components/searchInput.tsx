import React, { useState } from 'react';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import '../styles/css/stylesComponents/searchInput.css';
import { InputText } from "primereact/inputtext";

const SearchInput: React.FC = () => {

    return (
        <IconField iconPosition="left" className='input__search'>
            <InputIcon className="pi pi-search"> </InputIcon>
            <InputText className='input__text' v-model="value1" placeholder="Search" />
        </IconField>
    );
}

export default SearchInput;
