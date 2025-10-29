using TestBoarding.Infra;

namespace TestBoarding.Core
{
    public class TestService : ITestService
    {
        private readonly InfraService _infraService;

        public TestService()
        {
            _infraService = new InfraService();
        }

        public string GetMessage()
        {
            return $"Hello from TestService! {_infraService.GetInfraMessage()}";
        }
    }
}
