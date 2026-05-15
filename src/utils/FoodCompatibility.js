// ==================== المنتجات ====================
// Products data
//export const products = [
  //  {
    //    id: 1,
      //  name: "Dry Food for Kittens",
        //price: 150,
        //proteinPercent: 34,
  //      fatPercent: 15,
    //    hasGrains: false,
   //     hasChicken: true,
     //   hasFish: false,
      //  isDry: true,
       // minAgeMonths: 0,
        //maxAgeMonths: 12,
        //suitableFor: ["kitten"],
        //warningMessage: "Not suitable for adult cats (over 12 months)"
    //},
    // ... rest of your products
////];

// Smart compatibility checker
export function checkFoodCompatibility(catInfo, product) {
    const warnings = [];
    
    // Age check
    if (catInfo.ageMonths < product.minAgeMonths) {
        warnings.push(`Your cat is too young (${catInfo.ageMonths} months) - this food is suitable from ${product.minAgeMonths} months`);
    }
    if (catInfo.ageMonths > product.maxAgeMonths) {
        warnings.push(`Your cat is too old (${catInfo.ageMonths} months) - this food is only suitable up to ${product.maxAgeMonths} months`);
    }
    
    // Allergies check
    if (catInfo.allergies === "grains" && product.hasGrains) {
        warnings.push(`⚠️ Your cat has grain allergies, but this product contains grains`);
    }
    if (catInfo.allergies === "chicken" && product.hasChicken) {
        warnings.push(`⚠️ Your cat has chicken allergies, but this product contains chicken`);
    }
    if (catInfo.allergies === "fish" && product.hasFish) {
        warnings.push(`⚠️ Your cat has fish allergies, but this product contains fish`);
    }
    
    // Protein check
    if (catInfo.ageMonths < 12 && product.proteinPercent < 30) {
        warnings.push(`Kittens need high protein (30%+), but this product has only ${product.proteinPercent}%`);
    }
    
    if (catInfo.ageMonths > 120 && product.proteinPercent > 32) {
        warnings.push(`Senior cats need moderate protein, but this product has ${product.proteinPercent}% (too high)`);
    }
    
    // Dry food for senior cats
    if (catInfo.ageMonths > 120 && product.isDry && product.proteinPercent > 28) {
        warnings.push(`Senior cats may have difficulty chewing dry food - wet food is better`);
    }
    
    // Additional notes check
    if (catInfo.notes) {
        const notesLower = catInfo.notes.toLowerCase();
        if ((notesLower.includes("obesity") || notesLower.includes("fat")) && product.fatPercent > 12) {
            warnings.push(`Your cat has obesity issues - this product has ${product.fatPercent}% fat (too high)`);
        }
        if ((notesLower.includes("kidney") || notesLower.includes("renal")) && product.proteinPercent > 28) {
            warnings.push(`Your cat has kidney issues - needs protein under 28%`);
        }
    }
    
    if (warnings.length > 0) {
        return {
            isCompatible: false,
            warnings: warnings,
            message: `⚠️ Warning: ${warnings.join(" - ")}`
        };
    } else {
        return {
            isCompatible: true,
            warnings: [],
            message: `✅ This product is completely suitable for your cat`
        };
    }
}