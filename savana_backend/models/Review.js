const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true }
}, {
    timestamps: true
});

// Calculate average rating dynamically and update Product model (Implementation depends on product controller/middleware)
ReviewSchema.statics.getAverageRating = async function (productId) {
    const obj = await this.aggregate([
        { $match: { product: productId } },
        { $group: { _id: '$product', averageRating: { $avg: '$rating' }, numOfReviews: { $sum: 1 } } }
    ]);

    try {
        await this.model('Product').findByIdAndUpdate(productId, {
            rating: obj[0]?.averageRating || 0,
            reviews: obj[0]?.numOfReviews || 0
        });
    } catch (err) {
        console.error(err);
    }
};

// Call getAverageRating after saving review
ReviewSchema.post('save', function () {
    this.constructor.getAverageRating(this.product);
});

// Call getAverageRating after removing review
ReviewSchema.post('remove', function () {
    this.constructor.getAverageRating(this.product);
});

module.exports = mongoose.model('Review', ReviewSchema);
