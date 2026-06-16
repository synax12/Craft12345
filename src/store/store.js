import { configureStore } from "@reduxjs/toolkit";
import profileSlice from "./slices/ProfileSlice";
import fileSlice from "./slices/FileSlice";
import aboutMeSlice from "./slices/AboutMeSlice";
import skillSlice from "./slices/SkillSlice";
import experienceSlice from "./slices/ExperienceSlice";
import educationSlice from "./slices/EducationSlice";
import templateSlice from "./slices/TemplateSlice";

const store = configureStore({
    reducer: {
        profile: profileSlice,
        file: fileSlice,
        aboutMe: aboutMeSlice,
        skills: skillSlice,
        experience: experienceSlice,
        education: educationSlice,
        template: templateSlice,
    }
})

export default store;