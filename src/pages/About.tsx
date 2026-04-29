import { Heart, Users, Target, Award } from 'lucide-react';

const teamMembers = [
  {
    name: '开发团队',
    role: '全栈开发',
    bio: '专注于酒店科技领域的创新',
    avatar: '👨‍💻'
  },
  {
    name: '产品团队',
    role: '产品设计',
    bio: '致力于打造用户友好的产品体验',
    avatar: '👩‍🎨'
  },
  {
    name: '运营团队',
    role: '酒店运营',
    bio: '拥有丰富的OTA运营经验',
    avatar: '👨‍💼'
  }
];

export const About = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
            <Heart size={16} />
            关于我们
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            认识<span className="gradient-text"> OTA Manager</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            我们是一支热爱酒店科技的团队，致力于让OTA运营更简单高效
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: <Target size={32} />, title: '使命', desc: '让每个酒店/民宿都能轻松管理OTA平台，获得更多曝光和订单' },
            { icon: <Award size={32} />, title: '愿景', desc: '成为最受酒店欢迎的OTA智能运营工具' },
            { icon: <Heart size={32} />, title: '价值观', desc: '用户至上、持续创新、真诚服务、追求卓越' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white mx-auto mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">我们的团队</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-orange-100 flex items-center justify-center mx-auto mb-4 text-4xl">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold mb-1 text-gray-800">{member.name}</h3>
                <p className="text-primary-600 mb-3 text-sm font-medium">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users size={32} className="text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-800">联系我们</h2>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <p className="text-gray-600 mb-6">
                我们很乐意听取您的反馈和建议。虽然目前联系我们部分保持为空，
                但我们正在努力搭建更完善的沟通渠道。
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { label: '邮箱', value: '敬请期待' },
                  { label: '微信', value: '敬请期待' },
                  { label: 'QQ', value: '敬请期待' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                    <div className="text-gray-700">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-500 mb-4">感谢您使用 OTA Manager！</p>
          <p className="text-gray-400 text-sm">Made with ❤️ for the hospitality industry</p>
        </div>
      </div>
    </div>
  );
};
