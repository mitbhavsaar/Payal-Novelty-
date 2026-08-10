import mongoose from 'mongoose';

const festivalSettingsSchema = new mongoose.Schema({
  autoEnabled: { type: Boolean, default: true },
  forcedFestival: { type: String, default: null } // id of the forced festival or null
}, {
  timestamps: true
});

const FestivalSettings = mongoose.model('FestivalSettings', festivalSettingsSchema);
export default FestivalSettings;
