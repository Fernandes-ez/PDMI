import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { menuCategories } from '../data/menu';

type MenuScreenProps = {
  category: keyof typeof menuCategories;
};

export default function MenuScreen({ category }: MenuScreenProps) {
  const data = menuCategories[category];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.heroTopRow}>
          <View style={[styles.heroIconWrap, { backgroundColor: `${data.accent}18` }]}>
            <MaterialCommunityIcons name={data.heroIcon} size={34} color={data.accent} />
          </View>
        </View>

        <Text style={styles.heroLabel}>Cardápio</Text>
        <Text style={styles.heroTitle}>{data.title}</Text>
        <Text style={styles.heroSubtitle}>{data.subtitle}</Text>
        <Text style={styles.heroDescription}>{data.description}</Text>

        <View style={styles.metaRow}>
          {data.chips.map((chip) => (
            <Text key={chip} style={styles.metaText}>
              {chip}
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Sugestões da casa</Text>
        <Text style={styles.sectionSubtitle}>Escolha um item para montar seu pedido</Text>
      </View>

      <View style={styles.list}>
        {data.items.map((item) => (
          <Pressable key={item.name} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
            <View style={[styles.itemIconWrap, { backgroundColor: `${data.accent}18` }]}>
              <MaterialCommunityIcons name={item.icon} size={24} color={data.accent} />
            </View>

            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={[styles.badgeText, { color: data.accent }]}>{item.badge}</Text>
              </View>

              <Text style={styles.itemDescription}>{item.description}</Text>

              <View style={styles.cardFooter}>
                <Text style={[styles.price, { color: data.accent }]}>{item.price}</Text>
                <Text style={styles.footerNote}>Pedido individual</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#100B14',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
    gap: 14,
  },
  hero: {
    borderRadius: 24,
    padding: 20,
    gap: 8,
    backgroundColor: '#160F1D',
    borderWidth: 1,
    borderColor: '#332042',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIconWrap: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLabel: {
    color: '#7B8494',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '900',
  },
  heroSubtitle: {
    color: '#FFF0D8',
    fontSize: 16,
    fontWeight: '700',
  },
  heroDescription: {
    color: '#B0BAC9',
    fontSize: 14,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  metaText: {
    color: '#8B94A4',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    color: '#F6F7FB',
    fontSize: 22,
    fontWeight: '900',
  },
  sectionSubtitle: {
    color: '#8F98AA',
    fontSize: 14,
  },
  list: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    gap: 14,
    borderRadius: 18,
    padding: 16,
    backgroundColor: '#16111D',
    borderWidth: 1,
    borderColor: '#31203A',
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.95,
  },
  itemIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  cardBody: {
    flex: 1,
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 12,
  },
  itemName: {
    flex: 1,
    color: '#F6F7FB',
    fontSize: 17,
    fontWeight: '800',
  },
  badgeText: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  itemDescription: {
    color: '#A0A9B8',
    fontSize: 13,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  price: {
    fontSize: 17,
    fontWeight: '900',
  },
  footerNote: {
    color: '#9488A7',
    fontSize: 12,
    fontWeight: '700',
  },
});