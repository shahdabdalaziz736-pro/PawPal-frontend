// utils/petCompatibility.js

export function checkPetCompatibility(pet, product) {
    // Get pet type from database (passed from frontend)
    const petType = (pet?.petType || pet?.pet_type || '').toUpperCase();
    const productPetType = (product?.petType || product?.pet_type || '').toUpperCase();

    const warnings = [];

    // 1. Check if product matches pet type
    const isForBoth = ['BOTH', 'DOG_AND_CAT', 'DOG & CAT', 'DOG&CAT'].includes(productPetType);

    if (productPetType && !isForBoth && productPetType !== petType) {
        warnings.push(`This product is for ${productPetType === 'DOG' ? 'dogs' : 'cats'}, but your pet is a ${petType === 'DOG' ? 'dog' : 'cat'}!`);
        return { compatible: false, warnings };
    }

    // 2. Dog-specific warnings
    if (petType === 'DOG') {
        if (product.contains_chocolate || product.containsChocolate) {
            warnings.push('Chocolate is TOXIC to dogs!');
        }
        if (product.contains_xylitol || product.containsXylitol) {
            warnings.push(' Xylitol is TOXIC to dogs!');
        }
    }

    // 3. Cat-specific warnings
    if (petType === 'CAT') {
        if (product.contains_onion || product.containsOnion) {
            warnings.push(' Onion/Garlic is TOXIC to cats!');
        }
        const protein = product.protein_percent || product.proteinPercent;
        if (protein && protein < 26) {
            warnings.push(`Cats need 26%+ protein, this has ${protein}%`);
        }
    }

    // 4. Age check
    const minAge = product.min_age_months || product.minAgeMonths;
    const maxAge = product.max_age_months || product.maxAgeMonths;

    if (minAge && pet.ageMonths < minAge) {
        warnings.push(` Your pet is too young (${pet.ageMonths} months) - suitable from ${minAge} months`);
    }
    if (maxAge && pet.ageMonths > maxAge) {
        warnings.push(` Your pet is too old (${pet.ageMonths} months) - suitable up to ${maxAge} months`);
    }

    // 5. Allergies check
    const allergies = (pet.allergies || '').toLowerCase();
    const hasGrains = product.has_grains || product.hasGrains;
    const hasChicken = product.has_chicken || product.hasChicken;

    if (allergies === 'grains' && hasGrains) {
        warnings.push(' Your pet has grain allergies, but this product contains grains');
    }
    if (allergies === 'chicken' && hasChicken) {
        warnings.push('Your pet has chicken allergies, but this product contains chicken');
    }

    // 6. Return result
    if (warnings.length > 0) {
        return {
            compatible: false,
            warnings: warnings,
            message: warnings.join(' • ')
        };
    }

    return {
        compatible: true,
        warnings: [],
        message: ` This product is suitable for your ${petType === 'DOG' ? 'dog' : 'cat'}!`
    };
}

// Helper: Get compatible products for a pet
export function getCompatibleProducts(pet, products) {
    const compatible = [];
    const incompatible = [];

    for (const product of products) {
        const result = checkPetCompatibility(pet, product);
        if (result.compatible) {
            compatible.push({ ...product, compatibilityMessage: result.message });
        } else {
            incompatible.push({ ...product, compatibilityMessage: result.message, warnings: result.warnings });
        }
    }

    return {
        compatibleCount: compatible.length,
        incompatibleCount: incompatible.length,
        compatibleProducts: compatible,
        incompatibleProducts: incompatible
    };
}