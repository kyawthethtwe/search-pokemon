import { describe, it, expect } from '@jest/globals';
import { bulbasaurMock, squirtleMock,charmanderMock } from './mocks/pokemonMocks';

describe('Pokemon Type Tests', () => {
    describe('Bulbasauur', () => {
        it('should be Grass type', () => {
            expect(bulbasaurMock.types).toContain('Grass');
        })
    });
    describe('Charmander', () => {
        it('should be Fire type', () => {
            expect(charmanderMock.types).toContain('Fire');
        })
    });;
    describe('Squirtle', () => {
        it('should be Water type', () => {
            expect(squirtleMock.types).toContain('Water');
        })
    });
})