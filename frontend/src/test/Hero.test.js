import React from "react";
import {render , screen} from '@testing-library/react';
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

describe('Hero Component', () => {
    test('renders hero image', () => {
        // ... your render logic ...
        
        const heroImage = screen.getByAltText('Hero Image');
        expect(heroImage).toBeInTheDocument();
        
        // Change "except" to "expect" right here:
        expect(heroImage).toHaveAttribute("src", "media/homeHero.png");
    });
});