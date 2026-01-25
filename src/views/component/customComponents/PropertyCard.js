import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const PropertyCard = ({
  image,
  tag,
  status,
  area,
  price,
  title,
  location,
  bedrooms,
  bathrooms,
  parking,
  owner,
  date,
  onLikePress,
  onSharePress,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={typeof image === 'string' ? { uri: image } : image}
          style={styles.image}
        />
        <LinearGradient
          colors={['transparent', 'rgba(96,55,20,0.85)']}
          style={styles.gradient}
        />

        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
          <View style={styles.status}>
            <Text style={styles.statusText}>{status}</Text>
          </View>
        </View>

        <View style={styles.overlay}>
          <Text style={styles.area}>{area}</Text>
          <Text style={styles.price}>{price}</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity onPress={onLikePress} style={styles.iconBox}>
              <MaterialCommunityIcons
                name="heart-outline"
                size={20}
                color="#603714"
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={onSharePress} style={styles.iconBox}>
              <MaterialCommunityIcons
                name="share-variant-outline"
                size={20}
                color="#603714"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 4,
          }}
        >
          <MaterialCommunityIcons
            name="map-marker-outline"
            size={16}
            color="#603714"
            style={{ marginRight: 4 }}
          />
          <Text style={styles.location}>{location}</Text>
        </View>

        <View style={styles.featureContainer}>
          <View style={styles.featureBox}>
            <Text style={styles.featureLabel}>Bedrooms</Text>
            <View style={styles.featureRow}>
              <MaterialCommunityIcons
                name="bed-king-outline"
                size={22}
                color="#C49A6C"
              />
              <Text style={styles.featureValue}>{bedrooms}</Text>
            </View>
          </View>

          <View style={styles.featureBox}>
            <Text style={styles.featureLabel}>Bathrooms</Text>
            <View style={styles.featureRow}>
              <MaterialCommunityIcons
                name="bathtub-outline"
                size={22}
                color="#C49A6C"
              />
              <Text style={styles.featureValue}>{bathrooms}</Text>
            </View>
          </View>

          <View style={[styles.featureBox, { borderRightWidth: 0 }]}>
            <Text style={styles.featureLabel}>Parking</Text>
            <View style={styles.featureRow}>
              <MaterialCommunityIcons
                name="car-outline"
                size={22}
                color="#C49A6C"
              />
              <Text style={styles.featureValue}>{parking}</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>{owner}</Text>
          <Text>{date}</Text>
        </View>
      </View>
    </View>
  );
};

export default PropertyCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 4,
    width: '92%',
    alignSelf: 'center',
  },
  imageContainer: {
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  tagRow: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
  },
  tag: {
    backgroundColor: '#ff9800',
    padding: 6,
    borderRadius: 6,
    marginRight: 6,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '55%',
  },
  status: {
    backgroundColor: '#4caf50',
    padding: 6,
    borderRadius: 6,
  },
  tagText: {
    color: '#fff',
    fontSize: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
  },
  overlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
  },
  area: {
    color: '#fff',
    fontSize: 14,
  },
  price: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  iconBox: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  location: {
    color: '#666',
    marginVertical: 4,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: '#888',
  },
  featureContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C9B8FF',
    borderRadius: 12,
    marginTop: 12,
  },

  featureBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRightWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#C9B8FF',
  },

  featureLabel: {
    color: '#6B6B6B',
    fontSize: 14,
    marginBottom: 6,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  featureIcon: {
    fontSize: 18,
    marginRight: 6,
  },

  featureValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
});
