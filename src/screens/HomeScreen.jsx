import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { useTypewriter } from '../hooks/useTypewriter';
import { ROLES, STATS, PROJECTS, SKILL_GROUPS, EXPERIENCE, EDUCATION } from '../constants/portfolioData';

const HomeScreen = () => {
  const typedRole = useTypewriter(ROLES, 80, 2000);

  const getStatColor = (accent) => {
    switch (accent) {
      case 'cyan': return '#4fd8c4';
      case 'amber': return '#f2a641';
      case 'violet': return '#9b8cf2';
      case 'emerald': return '#52d68a';
      default: return '#e9edf3';
    }
  };

  const getSkillBorder = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('languages')) return '#4fd8c4';
    if (cat.includes('full stack')) return '#52d68a';
    if (cat.includes('ai')) return '#9b8cf2';
    if (cat.includes('robotics')) return '#f2a641';
    return '#1c2636';
  };

  const getTagStyles = (tagType) => {
    switch (tagType?.toLowerCase()) {
      case 'ai': return { border: 'rgba(155, 140, 242, 0.4)', text: '#9b8cf2' };
      case 'robotics': return { border: 'rgba(242, 166, 65, 0.4)', text: '#f2a641' };
      case 'web': return { border: 'rgba(79, 216, 196, 0.4)', text: '#4fd8c4' };
      default: return { border: '#1c2636', text: '#90a0b7' };
    }
  };

  return (
    <ScrollView style={styles.pageContainer} showsVerticalScrollIndicator={false}>
      
      <View style={styles.heroInner}>
        <View style={styles.portraitWrapper}>
          <View style={styles.heroPortrait}>
            <Image 
              source={require('../../assets/profile.png')} 
              style={styles.portraitImg} 
            />
            <View style={[styles.bracket, styles.bracketTl]} />
            <View style={[styles.bracket, styles.bracketTr]} />
            <View style={[styles.bracket, styles.bracketBl]} />
            <View style={[styles.bracket, styles.bracketBr]} />
          </View>
        </View>

        <View style={styles.heroContent}>
          <Text style={styles.heroName}>Abdellrahman AlHanaqtah</Text>
          <Text style={styles.heroRole}>
            {typedRole}
            <Text style={styles.caret}>|</Text>
          </Text>
          
          <Text style={styles.heroDesc}>
            I am an Intelligent Systems Engineer with a primary focus on engineering smart, scalable{' '}
            <Text style={styles.hl}>full-stack web applications</Text>. While my daily drive is building robust web platforms from frontend to backend, my background allows me to seamlessly integrate advanced capabilities like{' '}
            <Text style={styles.hl}>Artificial Intelligence</Text>,{' '}
            <Text style={styles.hl}>computer vision models</Text>, standalone{' '}
            <Text style={styles.hl}>robotic frameworks</Text>, and secure{' '}
            <Text style={styles.hl}>networking architectures</Text> into cohesive digital solutions.
          </Text>
        </View>
      </View>

      <View style={styles.statGrid}>
        {STATS.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <Text style={[styles.statValue, { color: getStatColor(stat.accent) }]}>
              {stat.prefix || ''}{stat.number !== undefined ? stat.number : stat.text}{stat.suffix || ''}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionInner}>
        <Text style={styles.sectionTitle}>Projects</Text>
        {PROJECTS.map((item) => {
          const theme = getTagStyles(item.tag);
          return (
            <View key={item.id} style={styles.projectCard}>
              <View style={styles.projectTop}>
                <Text style={styles.projectId}>{item.id}</Text>
                {item.tag && (
                  <View style={[styles.projectTag, { borderColor: theme.border }]}>
                    <Text style={[styles.tagText, { color: theme.text }]}>{item.tag}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.projectTitle}>{item.title}</Text>
              <Text style={styles.projectDesc}>{item.description}</Text>
              {item.link && (
                <TouchableOpacity style={styles.projectLink} onPress={() => Linking.openURL(item.link)}>
                  <Text style={styles.linkText}>view_source() →</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.sectionInner}>
        <Text style={styles.sectionTitle}>Experience</Text>
        <View style={styles.timelineContainer}>
          <View style={styles.timelineLine} />
          {EXPERIENCE.map((item, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineCard}>
                <Text style={styles.timelineDuration}>{item.duration}</Text>
                <Text style={styles.roleTitle}>{item.role}</Text>
                <Text style={styles.timelineCompany}>{item.company}</Text>
                {item.certLink && (
                  <TouchableOpacity style={styles.btnOutline} onPress={() => Linking.openURL(item.certLink)}>
                    <Text style={styles.btnOutlineText}>{item.buttonText}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.sectionInner}>
        <Text style={styles.sectionTitle}>Skills</Text>
        {SKILL_GROUPS.map((group, index) => (
          <View key={index} style={[styles.skillCard, { borderLeftColor: getSkillBorder(group.category) }]}>
            <Text style={styles.skillCategory}>{group.category}</Text>
            <View style={styles.skillTags}>
              {group.skills.map((skill, idx) => (
                <View key={idx} style={styles.skillTag}>
                  <Text style={styles.skillTagText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.sectionInnerSub}>
        <Text style={styles.sectionTitle}>Education</Text>
        {EDUCATION.map((item, index) => (
          <View key={index} style={styles.educationCard}>
            <Text style={styles.educationSchool}>{item.school}</Text>
            <Text style={styles.degreeTitle}>{item.degree}</Text>
            <Text style={styles.educationDetail}>{item.detail}</Text>
            {item.certLink && (
              <TouchableOpacity style={styles.btnOutline} onPress={() => Linking.openURL(item.certLink)}>
                <Text style={styles.btnOutlineText}>verify_degree()</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: '#070b12',
  },
  heroInner: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  portraitWrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heroPortrait: {
    position: 'relative',
    width: 180,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    padding: 2,
  },
  portraitImg: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  bracket: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: '#4fd8c4',
  },
  bracketTl: {
    top: 6,
    left: 6,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 6,
  },
  bracketTr: {
    top: 6,
    right: 6,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: 6,
  },
  bracketBl: {
    bottom: 6,
    left: 6,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: 6,
  },
  bracketBr: {
    bottom: 6,
    right: 6,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 6,
  },
  heroContent: {
    width: '100%',
  },
  heroName: {
    fontSize: 30,
    fontWeight: '700',
    color: '#e9edf3',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  heroRole: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '500',
    color: '#9b8cf2',
    marginBottom: 20,
    minHeight: 24,
  },
  caret: {
    color: '#4fd8c4',
    fontWeight: '700',
  },
  heroDesc: {
    color: '#90a0b7',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 16,
  },
  hl: {
    color: '#4fd8c4',
    fontWeight: '500',
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: 'monospace',
    fontSize: 10,
    textTransform: 'uppercase',
    color: '#566578',
    marginBottom: 6,
    letterSpacing: 0.8,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  sectionInner: {
    paddingVertical: 20,
  },
  sectionInnerSub: {
    paddingVertical: 20,
    paddingBottom: 60,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e9edf3',
    marginBottom: 20,
  },
  projectCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  projectTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectId: {
    fontFamily: 'monospace',
    fontSize: 11,
    color: '#566578',
  },
  projectTag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  tagText: {
    fontFamily: 'monospace',
    fontSize: 10,
    fontWeight: '500',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e9edf3',
    marginBottom: 8,
  },
  projectDesc: {
    color: '#90a0b7',
    fontSize: 14,
    lineHeight: 22,
  },
  projectLink: {
    marginTop: 16,
    alignSelf: 'flex-start',
  },
  linkText: {
    fontFamily: 'monospace',
    fontSize: 12,
    fontWeight: '500',
    color: '#4fd8c4',
  },
  timelineContainer: {
    position: 'relative',
    paddingLeft: 24,
  },
  timelineLine: {
    position: 'absolute',
    left: 4,
    top: 12,
    bottom: 24,
    width: 2,
    backgroundColor: '#1c2636',
  },
  timelineItem: {
    position: 'relative',
    marginBottom: 16,
  },
  timelineDot: {
    position: 'absolute',
    left: -25,
    top: 22,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#070b12',
    borderWidth: 2,
    borderColor: '#4fd8c4',
  },
  timelineCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 14,
    padding: 20,
  },
  timelineDuration: {
    fontFamily: 'monospace',
    color: '#566578',
    fontSize: 11,
    marginBottom: 6,
  },
  roleTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#e9edf3',
  },
  timelineCompany: {
    color: '#4fd8c4',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
    marginBottom: 12,
  },
  skillCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderLeftWidth: 3,
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
  },
  skillCategory: {
    fontFamily: 'monospace',
    fontWeight: '600',
    fontSize: 14,
    color: '#e9edf3',
    marginBottom: 12,
  },
  skillTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    backgroundColor: '#0d1420',
    borderWidth: 1,
    borderColor: '#16202f',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillTagText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#90a0b7',
  },
  educationCard: {
    backgroundColor: '#0f1826',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 16,
    padding: 22,
    marginBottom: 16,
  },
  educationSchool: {
    color: '#9b8cf2',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  degreeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e9edf3',
    lineHeight: 22,
    marginBottom: 4,
  },
  educationDetail: {
    color: '#566578',
    fontSize: 12,
    marginBottom: 14,
  },
  btnOutline: {
    fontFamily: 'monospace',
    borderWidth: 1,
    borderColor: '#1c2636',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  btnOutlineText: {
    fontFamily: 'monospace',
    color: '#90a0b7',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default HomeScreen;